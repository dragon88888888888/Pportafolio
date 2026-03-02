export interface SkillDomain {
  domain: { en: string; es: string }
  items: string[]
  display: 'badges' | 'text-grid'
}

export const skills: SkillDomain[] = [
  {
    domain: { en: 'Languages', es: 'Lenguajes' },
    items: ['Python', 'TypeScript'],
    display: 'badges',
  },
  {
    domain: { en: 'Frontend', es: 'Frontend' },
    items: ['React', 'Next.js', 'Astro'],
    display: 'badges',
  },
  {
    domain: { en: 'Mobile', es: 'Movil' },
    items: ['Expo (React Native)'],
    display: 'badges',
  },
  {
    domain: { en: 'AI & Agents', es: 'IA y Agentes' },
    items: [
      'Multi-agent systems',
      'LLM integration',
      'Agent architectures',
      'RAG',
      'Tool orchestration',
    ],
    display: 'text-grid',
  },
  {
    domain: { en: 'Backend', es: 'Backend' },
    items: ['Python APIs', 'Node.js'],
    display: 'badges',
  },
  {
    domain: { en: 'DevOps', es: 'DevOps' },
    items: ['Docker', 'Vercel', 'GitHub Actions'],
    display: 'badges',
  },
]
