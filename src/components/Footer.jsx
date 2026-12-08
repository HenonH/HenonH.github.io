import { Mail } from 'lucide-react'
import { profile } from '../data/content'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-white/10">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
        <span>
          © {year} {profile.firstName} {profile.lastName}
        </span>
        <a href={`mailto:${profile.email}`} aria-label="Email" className="transition-colors hover:text-crimson">
          <Mail className="h-4 w-4" />
        </a>
      </div>
    </footer>
  )
}
