import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import Button from './Button'
import { NOT_AVAILABLE, profile } from '../data/content'

export default function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-20">
      <SectionHeading>Contact</SectionHeading>
      <Reveal>
        <p className="text-base">Want to work together or talk hardware? Send me an email.</p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-4 inline-block text-lg font-semibold text-white underline decoration-crimson/40 decoration-2 underline-offset-8 transition-colors hover:text-crimson-soft hover:decoration-crimson"
        >
          {profile.email}
        </a>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={`mailto:${profile.email}`} variant="solid">Email</Button>
          <Button href={profile.resume} download disabledLabel={NOT_AVAILABLE}>Resume</Button>
        </div>
      </Reveal>
    </section>
  )
}
