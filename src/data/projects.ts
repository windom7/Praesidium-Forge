export type Project = {
  name: string
  description: string
  stack: string[]
  github: string
  live: string
  caseStudy: string
  imageSrc?: string
  imageAlt?: string
}

export const projects: Project[] = [
  {
    name: 'CrewOS',
    description: 'Operational platform for crew management, scheduling, and mission readiness.',
    stack: ['React', 'Node', 'Postgres'],
    github: '#',
    live: '#',
    caseStudy: '#',
  },
  {
    name: 'ProcuSmart',
    description: 'AI-enhanced procurement intelligence and vendor analytics platform.',
    stack: ['Next.js', 'Tailwind', 'Python'],
    github: '#',
    live: '#',
    caseStudy: '#',
  },
  {
    name: 'Raphielytics',
    description: 'Data analytics and reporting platform with deep operational insights.',
    stack: ['Python', 'AWS', 'React'],
    github: '#',
    live: '#',
    caseStudy: '#',
  },
]
