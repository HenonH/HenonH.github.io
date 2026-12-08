import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import SplitText from '../components/SplitText'
import Reveal from '../components/Reveal'
import Tag from '../components/Tag'
import ProjectImage from '../components/ProjectImage'
import { NDA_NOTE, profile, projects } from '../data/content'

function Block({ label, children }) {
  return (
    <Reveal className="grid gap-3 border-t border-white/10 pt-6 md:grid-cols-[160px_1fr]">
      <h2 className="label pt-0.5 text-crimson">{label}</h2>
      <div className="text-sm leading-relaxed sm:text-base">{children}</div>
    </Reveal>
  )
}

export default function ProjectPage() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)
  if (!project) return <Navigate to="/projects" replace />

  return (
    <article className="mx-auto max-w-4xl px-6 pb-12 pt-28">
      <Link to="/projects" className="label transition-colors hover:text-crimson">
        ← All projects
      </Link>

      <h1 className="font-display mt-6 text-white" style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)' }}>
        <SplitText text={project.title} stagger={0.03} />
      </h1>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="mt-3 text-base text-crimson-soft"
      >
        {project.subtitle}
      </motion.p>
      {project.tools.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.8 }}
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {project.tools.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
        animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
        transition={{ delay: 0.3, duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        className="mt-10"
      >
        <ProjectImage
          image={project.images[0]}
          fit="contain"
          className="aspect-[16/9]"
          emptyLabel={project.nda ? 'Images under NDA' : undefined}
        />
      </motion.div>

      {project.nda ? (
        <div className="mt-12 space-y-10">
          <Block label="What I Did">
            <ul className="space-y-3">
              {project.whatIDid.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-[0.7em] h-px w-3 shrink-0 bg-crimson" />
                  {item}
                </li>
              ))}
            </ul>
          </Block>
          <Reveal className="border-t border-white/10 pt-6">
            <p className="text-sm">{NDA_NOTE}</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-3 inline-block font-mono text-xs uppercase tracking-[0.15em] text-crimson-soft transition-colors hover:text-white"
            >
              Ask me about it →
            </a>
          </Reveal>
        </div>
      ) : (
        <>
          {project.stats.length > 0 && (
            <Reveal className="mt-8 grid grid-cols-2 border-l border-t border-white/10 sm:grid-cols-4">
              {project.stats.map((s) => (
                <div key={s.label} className="border-b border-r border-white/10 p-4">
                  <div className="text-lg font-semibold text-white">{s.value}</div>
                  <div className="mt-1 text-xs text-neutral-500">{s.label}</div>
                </div>
              ))}
            </Reveal>
          )}

          <div className="mt-12 space-y-10">
            <Block label="Problem">
              <p>{project.problem}</p>
            </Block>
            <Block label="What I Did">
              <ul className="space-y-3">
                {project.whatIDid.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-crimson" />
                    {item}
                  </li>
                ))}
              </ul>
            </Block>
            <Block label="Engineering Focus">
              <div className="flex flex-wrap gap-1.5">
                {project.focus.map((f) => (
                  <span key={f} className="border border-white/15 px-2.5 py-1 text-xs text-neutral-300">
                    {f}
                  </span>
                ))}
              </div>
            </Block>
            <Block label="Results">
              <p>{project.results}</p>
            </Block>
          </div>
        </>
      )}

      {project.images.length > 1 && (
        <section className="mt-16">
          <p className="label mb-5">Gallery</p>
          <div className="grid gap-5 sm:grid-cols-2">
            {project.images.slice(1).map((image, i) => (
              <Reveal key={image.src} delay={(i % 2) * 0.08}>
                <figure>
                  <a href={image.src} target="_blank" rel="noreferrer" className="group block overflow-hidden">
                    <ProjectImage
                      image={image}
                      fit="contain"
                      className="aspect-[4/3] transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </a>
                  <figcaption className="mt-2 text-xs text-neutral-500">{image.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
