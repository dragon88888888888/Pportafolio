export interface Project {
  id: string
  title: string
  shortDesc: { en: string; es: string }
  longDesc: { en: string; es: string }
  stack: string[]
  image: string
  portrait?: boolean
  github?: string
  live?: string
  featured: boolean
  order: number
}

export const projects: Project[] = [
  {
    id: 'edu-activa',
    title: 'Edu-Activa',
    shortDesc: {
      en: 'Automated academic evaluation platform using a Multi-Agent System that replicates expert panel review for complex case studies.',
      es: 'Plataforma de evaluacion academica automatizada con un Sistema Multi-Agente que replica la revision de paneles de expertos en casos de estudio.',
    },
    longDesc: {
      en: 'Edu-Activa is an advanced academic evaluation platform built with LangGraph that orchestrates a Multi-Agent System (MAS) to replicate and scale the methodology of human expert review panels. Developed alongside a professor from Tec de Monterrey, the system analyzes complex student work — business dilemmas, ethical cases, managerial problems — using detailed rubrics and weighted evaluation matrices. Unlike binary grading, it delivers objective, pedagogically rich feedback at scale, covering criteria that would normally require multiple subject-matter experts to evaluate.',
      es: 'Edu-Activa es una plataforma avanzada de evaluacion academica construida con LangGraph que orquesta un Sistema Multi-Agente (MAS) para replicar y escalar la metodologia de revision de paneles de expertos humanos. Desarrollada junto a un profesor del Tec de Monterrey, el sistema analiza trabajos complejos de los alumnos — dilemas empresariales, casos eticos, problemas gerenciales — mediante rubricas detalladas y matrices de evaluacion ponderadas. A diferencia de la correccion binaria, entrega retroalimentacion objetiva y pedagogicamente rica a escala, cubriendo criterios que normalmente requeririan multiples expertos.',
    },
    stack: ['Python', 'LangGraph', 'Multi-Agent Systems', 'SQL'],
    image: '/images/projects/edu-activa.webp',
    github: undefined,
    live: undefined,
    featured: true,
    order: 1,
  },
  {
    id: 'sql-agent',
    title: 'SQL Agent',
    shortDesc: {
      en: 'Natural language interface for any database that generates SQL queries, creates contextual charts, and renders them in an interactive dashboard.',
      es: 'Interfaz de lenguaje natural para cualquier base de datos que genera consultas SQL, crea graficas contextuales y las renderiza en un dashboard interactivo.',
    },
    longDesc: {
      en: 'A conversational SQL agent that goes beyond query generation. Connect it to any database through an ORM, ask questions in plain language, and receive not just the data but also contextually appropriate visualizations rendered in a live dashboard. The LangGraph agent decides when to query, what chart type fits the result, and how to present the information. Built in TypeScript for type-safe database integration.',
      es: 'Un agente SQL conversacional que va mas alla de la generacion de consultas. Conectalo a cualquier base de datos a traves de un ORM, haz preguntas en lenguaje natural y recibe no solo los datos sino tambien visualizaciones contextuales renderizadas en un dashboard en tiempo real. El agente LangGraph decide cuando consultar, que tipo de grafica se adapta al resultado y como presentar la informacion. Construido en TypeScript para integracion con tipado seguro.',
    },
    stack: ['TypeScript', 'LangGraph', 'ORM', 'Data Visualization'],
    image: '/images/projects/sql-agent.webp',
    github: 'https://github.com/dragon88888888888/BaseDatosChat',
    live: undefined,
    featured: true,
    order: 2,
  },
  {
    id: 'serenity',
    title: 'Serenity',
    shortDesc: {
      en: 'AI-powered psychological orientation platform that guides users through mental health challenges and connects them with nearby professionals and institutions.',
      es: 'Plataforma de orientacion psicologica con IA que guia a los usuarios en desafios de salud mental y los conecta con profesionales e instituciones cercanas.',
    },
    longDesc: {
      en: 'Serenity is a psychological orientation platform developed as a thesis project. Powered by a LangGraph conversational agent, it acts as an accessible first step for users facing emotional or mental health challenges — not as a replacement for a real psychologist, but as a compassionate guide. The system listens, orients, and provides resources including nearby mental health professionals and institutions relevant to the user\'s location and situation.',
      es: 'Serenity es una plataforma de orientacion psicologica desarrollada como proyecto de tesis. Impulsada por un agente conversacional con LangGraph, actua como un primer paso accesible para usuarios que enfrentan desafios emocionales o de salud mental — no como reemplazo de un psicologo real, sino como una guia empatica. El sistema escucha, orienta y proporciona recursos incluyendo profesionales de salud mental e instituciones cercanas relevantes para el usuario.',
    },
    stack: ['Python', 'LangGraph', 'Conversational AI'],
    image: '/images/projects/serenity.webp',
    github: 'https://github.com/dragon88888888888/__SERENITY__',
    live: undefined,
    featured: true,
    order: 3,
  },
  {
    id: 'vrm-avatar',
    title: '3D VRM Avatar',
    shortDesc: {
      en: 'Interactive 3D avatar in VRM format with real-time voice conversations powered by Gemini TTS — a prototype for future agent integration.',
      es: 'Avatar 3D interactivo en formato VRM con conversaciones de voz en tiempo real impulsadas por Gemini TTS — prototipo para futura integracion con agentes.',
    },
    longDesc: {
      en: 'A fully interactive 3D avatar rendered in the browser using Three.js and the @pixiv/three-vrm library. Users hold real-time voice conversations with the avatar, with speech synthesis handled by Gemini TTS. The avatar supports animations and lip-sync. Currently a standalone prototype; the roadmap includes connecting it to a full agent system for contextual intelligence and long-term memory.',
      es: 'Un avatar 3D completamente interactivo renderizado en el navegador usando Three.js y la libreria @pixiv/three-vrm. Los usuarios mantienen conversaciones de voz en tiempo real con el avatar, con sintesis de voz a cargo de Gemini TTS. El avatar soporta animaciones y sincronizacion labial. Actualmente es un prototipo independiente; el plan incluye conectarlo a un sistema de agentes completo para inteligencia contextual y memoria a largo plazo.',
    },
    stack: ['TypeScript', 'Three.js', '@pixiv/three-vrm', 'Gemini TTS'],
    image: '/images/projects/vrm-avatar.webp',
    github: undefined,
    live: undefined,
    featured: false,
    order: 1,
  },
  {
    id: 'thincrs',
    title: "Smartape.ai",
    shortDesc: {
      en: "Two production websites built for Thincr's, a tech company, in a collaborative freelance engagement.",
      es: "Dos sitios web en produccion construidos para Thincr's, una empresa de tecnologia, en un proyecto freelance colaborativo.",
    },
    longDesc: {
      en: "A pair of client websites developed for Thincr's, a technology company, through a collaborative freelance engagement with a team member. Both sites were delivered to production with polished UIs and full deployment, representing real client work with delivery expectations, feedback cycles, and hard deadlines.",
      es: "Un par de sitios web de cliente desarrollados para Thincr's, una empresa de tecnologia, en un proyecto freelance colaborativo con un companero de equipo. Ambos sitios fueron entregados a produccion con interfaces pulidas y despliegue completo, representando trabajo real con clientes, expectativas de entrega y plazos definidos.",
    },
    stack: ['Web Development', 'UI/UX', 'Production Deployment'],
    image: '/images/projects/thincrs.webp',
    github: undefined,
    live: 'https://smartape.ai',
    featured: false,
    order: 2,
  },
  {
    id: 'paia',
    title: 'PAIA — Multi-Agent Platform',
    shortDesc: {
      en: 'Multi-agent orchestration platform with agent creation, inter-agent communication, Google Calendar and email access, and long-term memory.',
      es: 'Plataforma de orquestacion multi-agente con creacion de agentes, comunicacion entre agentes, acceso a Google Calendar y correo, y memoria a largo plazo.',
    },
    longDesc: {
      en: 'PAIA is a platform for building and orchestrating AI agent networks. Users create agents, define their capabilities, and connect them with other agents — forming collaborative multi-agent systems. Each agent has access to Google Calendar, Gmail, and persistent long-term memory. Built with ReactFlow for visual agent management and LangGraph for orchestration. Developed in collaboration with Clemson University, PAIA also served as the backbone for a language learning research project where conversational agents helped users practice Spanish, English, and French with native-level fluency — featuring D-ID avatars for immersive practice sessions.',
      es: 'PAIA es una plataforma para construir y orquestar redes de agentes de IA. Los usuarios crean agentes, definen sus capacidades y los conectan con otros agentes, formando sistemas multi-agente colaborativos. Cada agente tiene acceso a Google Calendar, Gmail y memoria persistente a largo plazo. Construida con ReactFlow para la gestion visual de agentes y LangGraph para la orquestacion. Desarrollada en colaboracion con la Universidad de Clemson, PAIA tambien fue la base de un proyecto de investigacion en aprendizaje de idiomas, donde agentes conversacionales ayudaban a usuarios a practicar espanol, ingles y frances con fluidez de hablante nativo — con avatares D-ID para sesiones de practica inmersivas.',
    },
    stack: ['TypeScript', 'Python', 'LangGraph', 'ReactFlow', 'Google Calendar API', 'Gmail API'],
    image: '/images/projects/paia.webp',
    github: undefined,
    live: 'https://paia.haielab.org',
    featured: false,
    order: 3,
  },
  {
    id: 'nova',
    title: 'Nova — Travel Planner App',
    shortDesc: {
      en: 'Mobile travel planning app that builds AI-generated itineraries through a conversational agent, with Airbnb lodging integration and intelligent place search.',
      es: 'App movil de planificacion de viajes que genera itinerarios con IA a traves de un agente conversacional, con integracion de Airbnb y busqueda inteligente de lugares.',
    },
    longDesc: {
      en: 'Nova is a mobile travel planning application built with Expo and TypeScript. An AI agent creates personalized travel itineraries through a conversational interface, planning trips end-to-end based on user preferences, budget, and travel style. The app integrates with Airbnb for lodging suggestions and provides intelligent search for attractions, restaurants, and activities. A second conversational agent acts as an always-available travel companion throughout the journey.',
      es: 'Nova es una aplicacion movil de planificacion de viajes construida con Expo y TypeScript. Un agente de IA genera itinerarios de viaje personalizados a traves de una interfaz conversacional, planificando viajes de principio a fin segun las preferencias, presupuesto y estilo de viaje del usuario. La app se integra con Airbnb para sugerencias de hospedaje y ofrece busqueda inteligente de atracciones, restaurantes y actividades. Un segundo agente conversacional actua como companero de viaje siempre disponible durante el recorrido.',
    },
    stack: ['Expo', 'TypeScript', 'AI Agent', 'Airbnb API'],
    image: '/images/projects/nova.webp',
    portrait: true,
    github: undefined,
    live: undefined,
    featured: false,
    order: 4,
  },
]

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.order - b.order)

export const galleryProjects = projects
  .filter((p) => !p.featured)
  .sort((a, b) => a.order - b.order)
