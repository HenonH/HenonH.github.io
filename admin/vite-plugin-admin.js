import { execFile } from 'node:child_process'
import { readFile, writeFile, mkdir, unlink, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const CONTENT = path.join(ROOT, 'src', 'data', 'content.json')
const PUBLIC = path.join(ROOT, 'public')
const PAGE = path.join(ROOT, 'admin', 'index.html')

// The editor may only ever publish to the portfolio repo.
const ALLOWED_REMOTE = 'https://github.com/HenonH/HenonH.github.io.git'
const BRANCH = 'main'
const MAX_UPLOAD = 30 * 1024 * 1024
const ASSET_PATH = /^(?:(?:projects\/[a-z0-9-]+|logos)\/)?[a-z0-9_-][a-z0-9._-]*\.(?:webp|png|jpe?g|gif|svg|pdf)$/i

function git(args) {
  return new Promise((resolve, reject) => {
    execFile('git', args, { cwd: ROOT, windowsHide: true }, (err, stdout, stderr) => {
      if (err) reject(new Error((stderr || stdout || err.message).trim()))
      else resolve((stdout + stderr).trim())
    })
  })
}

async function repoInfo() {
  const [top, remote, branch, status] = await Promise.all([
    git(['rev-parse', '--show-toplevel']),
    git(['remote', 'get-url', 'origin']),
    git(['rev-parse', '--abbrev-ref', 'HEAD']),
    git(['status', '--porcelain']),
  ])
  const safe = path.resolve(top) === ROOT && remote === ALLOWED_REMOTE && branch === BRANCH
  return { remote, branch, safe, changes: status ? status.split('\n') : [] }
}

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    req.on('data', (c) => {
      size += c.length
      if (size > limit) {
        reject(new Error('Upload too large'))
        req.destroy()
      } else chunks.push(c)
    })
    req.on('end', () => resolve(Buffer.concat(chunks)))
    req.on('error', reject)
  })
}

function assetFile(rel) {
  if (!ASSET_PATH.test(rel)) throw new Error(`Invalid file path: ${rel}`)
  return path.join(PUBLIC, ...rel.split('/'))
}

function validate(data) {
  const ok =
    data &&
    typeof data.profile === 'object' &&
    Array.isArray(data.experience) &&
    Array.isArray(data.projects) &&
    Array.isArray(data.featured) &&
    Array.isArray(data.others) &&
    data.projects.every((p) => /^[a-z0-9-]+$/.test(p.id) && Array.isArray(p.images))
  if (!ok) throw new Error('Content has an unexpected shape; not saved.')
  const ids = data.projects.map((p) => p.id)
  if (new Set(ids).size !== ids.length) throw new Error('Two projects share the same id.')
}

const json = (res, status, body) => {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(body))
}

const version = async () => String((await stat(CONTENT)).mtimeMs)

const routes = {
  'GET /api/content': async () => ({ content: JSON.parse(await readFile(CONTENT, 'utf8')), version: await version() }),

  'PUT /api/content': async (req) => {
    const { content, deletes = [], base } = JSON.parse((await readBody(req, 5 * 1024 * 1024)).toString('utf8'))
    validate(content)
    if (base !== (await version())) {
      throw new Error('content.json changed outside this tab. Reload the editor (your unsaved edits will be lost).')
    }
    const text = JSON.stringify(content, null, 2) + '\n'
    await writeFile(CONTENT, text)
    const removed = []
    for (const rel of deletes) {
      if (text.includes(rel)) continue
      try {
        await unlink(assetFile(rel))
        removed.push(rel)
      } catch {
        /* already gone */
      }
    }
    return { saved: true, removed, version: await version() }
  },

  'POST /api/upload': async (req, url) => {
    const rel = url.searchParams.get('path') || ''
    const file = assetFile(rel)
    const body = await readBody(req, MAX_UPLOAD)
    await mkdir(path.dirname(file), { recursive: true })
    await writeFile(file, body)
    return { src: `./${rel}` }
  },

  'GET /api/git': () => repoInfo(),

  'POST /api/publish': async (req) => {
    const { message, push } = JSON.parse((await readBody(req, 64 * 1024)).toString('utf8'))
    const info = await repoInfo()
    if (!info.safe) throw new Error(`Refusing to publish: repo must be ${ALLOWED_REMOTE} on ${BRANCH}.`)
    const log = []
    if (info.changes.length) {
      await git(['add', '-A', '--', '.'])
      log.push(await git(['commit', '-m', (message || '').trim() || 'chore: update portfolio content']))
    } else log.push('Nothing new to commit.')
    if (push) log.push(await git(['push', 'origin', BRANCH]))
    return { log: log.join('\n\n'), ...(await repoInfo()) }
  },
}

export default function adminPlugin() {
  return {
    name: 'portfolio-admin',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__admin', async (req, res) => {
        const url = new URL(req.url, 'http://localhost')
        if (url.pathname === '/' || url.pathname === '/index.html') {
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(await readFile(PAGE))
          return
        }
        const handler = routes[`${req.method} ${url.pathname}`]
        if (!handler) return json(res, 404, { error: 'Not found' })
        try {
          json(res, 200, await handler(req, url))
        } catch (e) {
          json(res, 400, { error: e.message })
        }
      })
      server.httpServer?.once('listening', () => {
        const { port } = server.httpServer.address()
        setTimeout(() => server.config.logger.info(`\n  Portfolio editor: http://localhost:${port}/__admin/\n`), 50)
      })
    },
  }
}
