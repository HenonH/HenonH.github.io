import data from './content.json'

// Edit content.json directly or with the local editor (npm run edit).
export const { profile, experience, projects } = data

export const NOT_AVAILABLE = 'Not available yet'
export const NDA_NOTE = 'Images not available (NDA) 😔 but I can talk briefly about it 💪🏾'

export const navLinks = [
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

const byId = (ids) => ids.map((id) => projects.find((p) => p.id === id)).filter(Boolean)

export const featuredProjects = byId(data.featured)
export const otherProjects = byId(data.others)
