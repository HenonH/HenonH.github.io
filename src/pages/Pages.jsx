import Hero from '../components/Hero'
import ExperienceSection from '../components/ExperienceSection'
import ProjectsSection from '../components/ProjectsSection'
import ContactSection from '../components/ContactSection'

const Divider = () => <div className="mx-auto max-w-5xl border-t border-white/10" />

export function HomePage() {
  return (
    <>
      <Hero />
      <Divider />
      <ExperienceSection />
      <Divider />
      <ProjectsSection />
      <Divider />
      <ContactSection />
    </>
  )
}

const Single = ({ children }) => <div className="pt-12">{children}</div>

export const ExperiencePage = () => (
  <Single>
    <ExperienceSection />
  </Single>
)

export const ProjectsPage = () => (
  <Single>
    <ProjectsSection />
  </Single>
)

export const ContactPage = () => (
  <Single>
    <ContactSection />
  </Single>
)
