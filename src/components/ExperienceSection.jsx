import { Link } from 'react-router-dom'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import Tag from './Tag'
import { experience } from '../data/content'

export default function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-3xl px-6 py-20">
      <SectionHeading>Experience</SectionHeading>
      <div className="space-y-10">
        {experience.map((job) => (
          <Reveal key={job.company}>
            <article className="group flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden border border-white/10 bg-panel transition-colors duration-300 group-hover:border-crimson/50">
                <img src={job.logo} alt={`${job.company} logo`} className="h-full w-full object-contain" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-base font-semibold text-white">{job.company}</h3>
                  {job.project && (
                    <Link
                      to={`/projects/${job.project}`}
                      className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 transition-colors hover:text-crimson"
                    >
                      Project →
                    </Link>
                  )}
                </div>
                <p className="text-sm text-crimson-soft">{job.role}</p>
                {job.description.map((d) => (
                  <p key={d} className="mt-2 text-sm leading-relaxed">
                    {d}
                  </p>
                ))}
                {job.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {job.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
