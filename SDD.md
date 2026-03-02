# SPEC — Portfolio Personal
**Jesús Martínez García** · Software Engineer & AI Developer  
**Version:** 1.0 · **Status:** Draft · **Date:** 2025-03

> Este documento es el **source of truth** del proyecto. Toda decisión de implementación,
> diseño y contenido se deriva de aquí. El código sirve a la spec, no al revés.

---

## Table of Contents

1. [Overview](#1-overview)
2. [Requirements](#2-requirements)
3. [Architecture & Stack](#3-architecture--stack)
4. [Design System](#4-design-system)
5. [Page Structure](#5-page-structure)
6. [Section Specs](#6-section-specs)
   - 6.1 [Navbar](#61-navbar)
   - 6.2 [Hero](#62-hero)
   - 6.3 [About](#63-about)
   - 6.4 [Projects](#64-projects)
   - 6.5 [Skills](#65-skills)
   - 6.6 [Blog](#66-blog)
   - 6.7 [Hobbies](#67-hobbies)
   - 6.8 [Contact](#68-contact)
   - 6.9 [Footer](#69-footer)
7. [Data Schemas](#7-data-schemas)
8. [i18n](#8-i18n)
9. [File Structure](#9-file-structure)
10. [Acceptance Criteria](#10-acceptance-criteria)
11. [Open Items](#11-open-items)
12. [Implementation Tasks](#12-implementation-tasks)

---

## 1. Overview

| Field | Value |
|---|---|
| **Owner** | Jesús Martínez García |
| **Role displayed** | Software Engineer & AI Developer |
| **Type** | Personal portfolio — single landing page |
| **Framework** | Astro 4.x |
| **Deploy target** | Vercel (SSG) |
| **Languages** | EN (default) / ES — toggle in UI |
| **Domain** | TBD — *ver [Open Items](#11-open-items)* |

**Objetivo:** Presentar proyectos, habilidades y perfil a reclutadores y clientes potenciales con una landing rápida, limpia y bilingüe.

---

## 2. Requirements

### 2.1 Funcionales

- [ ] El sitio debe ser completamente estático (sin servidor)
- [ ] Toggle EN/ES que cambia todo el contenido sin reload
- [ ] Sección de proyectos: 3 cards featured + 6 en galería inferior
- [ ] Las cards de galería abren un modal al hacer click con info completa
- [ ] Formulario de contacto funcional (sin backend propio)
- [ ] Blog con artículos en Markdown, muestra los 3 más recientes en home
- [ ] CV descargable desde el Hero
- [ ] Links a GitHub, LinkedIn y correo
- [ ] Diseño totalmente responsive (mobile, tablet, desktop)

### 2.2 No funcionales

- [ ] Lighthouse score ≥ 95 en Performance, Accessibility, Best Practices, SEO
- [ ] First Contentful Paint < 1.2s
- [ ] Imágenes en formato `.webp`
- [ ] Zero dependencias JS innecesarias — Astro Islands solo donde haya interactividad real
- [ ] Accesible: navegable por teclado, contraste WCAG AA

### 2.3 Out of scope

- Backend propio
- Autenticación
- Dashboard o área privada
- Sección de equipo / PAIA
- Badges de herramientas de terceros en Skills (sin logos de modelos de AI ni algoritmos específicos)

---

## 3. Architecture & Stack

```
Astro 4.x (SSG)
├── Tailwind CSS v3       — utility-first styling, design tokens vía CSS vars
├── TypeScript            — tipado en componentes y schemas de contenido
├── Astro Content Collections — artículos de blog en .md / .mdx
├── Astro i18n            — routing y traducción multiidioma
├── GSAP 3.x              — animaciones (ScrollTrigger, timelines, microinteracciones)
├── Formspree / Resend    — formulario de contacto sin servidor
└── Vercel                — CI/CD desde GitHub, CDN global, SSG deploy
```

**Decisión clave:** Astro sobre Next.js porque el portafolio es una landing estática. Zero JS por default, sin hydration overhead.

**Nota GSAP:** los componentes con animaciones se cargan como Astro Islands (`client:load` o `client:visible`) para no bloquear el SSG. GSAP solo se hidrata donde se necesita.

---

## 4. Design System

### 4.1 Paleta de colores

```css
--color-primary:    #C0003C;   /* Rojo — CTAs, acentos fuertes */
--color-secondary:  #9B1D6E;   /* Morado — headings, hover states */
--color-dark:       #1A1A2E;   /* Fondo principal */
--color-surface:    #2A1A2E;   /* Cards y superficies elevadas */
--color-surface-2:  #3A2040;   /* Cards hover, modales */
--color-text:       #F5F0FF;   /* Texto principal */
--color-muted:      #A090B0;   /* Texto secundario */
--color-border:     #4A2A4A;   /* Bordes */
```

**Gradiente base:** `linear-gradient(135deg, #C0003C 0%, #9B1D6E 100%)`  
**Glow effect:** `box-shadow: 0 0 24px rgba(192, 0, 60, 0.35)`

### 4.2 Tipografía

| Rol | Fuente | Uso |
|---|---|---|
| Display | `Outfit` | H1, nombre, títulos de sección |
| Body | `Inter` | Párrafos, UI general |
| Mono | `JetBrains Mono` | Badges de stack, código |

Fuente: Google Fonts CDN. `font-display: swap`.

### 4.3 Espaciado y layout

- Max-width contenido: `1200px`
- Padding lateral mobile: `1rem`
- Padding lateral desktop: `2rem`
- Gap entre secciones: `6rem` desktop / `4rem` mobile

### 4.4 Componentes visuales

- **Cards:** `background: var(--color-surface)` + `backdrop-filter: blur(12px)` + border `1px solid var(--color-border)`
- **Hover en cards:** elevación con glow + `transform: translateY(-4px)` — animado con GSAP `gsap.to()`
- **Badges de stack:** fondo `var(--color-surface-2)`, texto mono, borde sutil
- **CTAs primarios:** gradiente rojo→morado, hover más brillante
- **CTAs secundarios:** outline con `var(--color-primary)`

---

## 5. Page Structure

```
/          → index.astro (EN default)
/es        → es/index.astro (ES)
/blog/[slug]        → artículo individual EN
/es/blog/[slug]     → artículo individual ES
```

**Orden de secciones en la landing:**

```
Navbar
└── Hero
└── About
└── Projects
└── Skills
└── Blog
└── Hobbies
└── Contact
└── Footer
```

Navegación: scroll-spy que resalta el link activo del Navbar según la sección visible.

---

## 6. Section Specs

### 6.1 Navbar

**Contenido:**
- Logo / nombre: `JMG` o `Jesús MG` — link a `#hero`
- Links: About · Projects · Skills · Blog · Contact
- Toggle EN/ES
- CTA: `Hire me` (link a `#contact`)

**Comportamiento:**
- Sticky top, `backdrop-filter: blur` al hacer scroll
- En mobile: hamburger menu con drawer lateral
- Smooth scroll al hacer click en cualquier link

---

### 6.2 Hero

**Contenido:**
```
[Avatar / ilustración técnica]     Jesús Martínez García
                                   Software Engineer & AI Developer
                                   [tagline — 1 línea]
                                   [CTA Ver proyectos]  [CTA Descargar CV]
```

| Campo | EN | ES |
|---|---|---|
| tagline | Building intelligent systems that actually work. | Construyendo sistemas inteligentes que realmente funcionan. |

**Comportamiento:**
- Rol con efecto typewriter usando GSAP `TextPlugin`
- Entrada del hero: timeline GSAP con stagger — avatar → nombre → rol → CTAs
- Fondo: dark con grid pattern sutil o partículas
- Scroll indicator animado con GSAP loop
- Layout 2 columnas desktop, 1 columna mobile (avatar arriba)

**Pendientes:** foto/avatar y PDF del CV — *ver [Open Items](#11-open-items)*

---

### 6.3 About

**Contenido:**

Bio EN:
> I'm a 20-year-old Software Engineer & AI Developer from Mexico, currently studying while taking on freelance projects. I build full-stack applications and intelligent agent systems — things that actually ship, not just prototypes. I care about writing clean, secure code and delivering software that solves real problems.

Bio ES:
> Soy un Software Engineer & AI Developer mexicano de 20 años, actualmente estudiando mientras trabajo en proyectos freelance. Construyo aplicaciones full-stack y sistemas de agentes inteligentes — cosas que realmente se entregan, no solo prototipos. Me importa escribir código limpio y seguro, y construir software que resuelva problemas reales.

**3 valores (icono + título + 1 línea):**

| Icono | EN | ES |
|---|---|---|
| ⚙️ | Ship real things — I build for production, not just to learn | Construyo para producción, no solo para aprender |
| 🧠 | Full-stack + AI — from interfaces to intelligent backends | Desde interfaces hasta backends inteligentes |
| 🔒 | Security-conscious — safe by design, not as an afterthought | Seguridad desde el diseño, no como parche |

- Links: GitHub · LinkedIn · Email

---

### 6.4 Projects

#### Featured (top 3)

- Grid de 3 columnas en desktop, 1 en mobile
- Tamaño de card: ~380px alto
- Contenido visible:
  - Screenshot / imagen del proyecto
  - Título
  - Descripción corta (2 líneas, EN/ES)
  - Badges de stack (máx. 4 visibles)
  - Links: `Live Demo` + `GitHub`
- Hover: overlay con descripción larga + todos los badges

#### Galería (6 proyectos restantes)

- Grid de 3 columnas desktop, 2 tablet, 1 mobile
- Cards compactas (~200px alto): imagen + título + 2 badges
- Click → abre **Modal**

#### Modal de proyecto

- `position: fixed`, centrado, `backdrop: rgba(0,0,0,0.7)`
- Cerrar: botón `×`, click fuera, tecla `ESC`
- Contenido: imagen grande, título, descripción larga, todos los badges, links
- Animación: GSAP `gsap.fromTo(modal, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.25, ease: 'power2.out' })`

**Total proyectos:** 9 (3 featured + 6 galería). Datos en `src/data/projects.ts`.

---

### 6.5 Skills

Organizado por dominio. Sin nombres de modelos de AI, sin herramientas de terceros que no sean parte del stack propio.

| Dominio | Tecnologías | Display |
|---|---|---|
| Languages | Python, TypeScript | Badges grandes con logo |
| Frontend | React, Next.js, Astro | Badges con logo |
| Mobile | Expo (React Native) | Badge con logo |
| AI & Agents | Multi-agent systems, LLM integration, Agent architectures, RAG, Tool orchestration | Grid de texto, sin logos externos |
| Backend | Python APIs, Node.js | Badges |
| DevOps | Docker, Vercel, GitHub Actions | Badges pequeños |

**Seguridad:** No aparece como dominio separado. Se comunica en About (ver 6.3).

---

### 6.6 Blog

- Muestra los **3 artículos más recientes** del Content Collection
- Cada card: título, fecha, descripción, tiempo de lectura, tags, link al artículo
- Link `View all posts` → `/blog`
- Si no hay artículos publicados: sección oculta con feature flag en `astro.config.mjs`

**Implementación:** Astro Content Collections con schema tipado en `src/content/config.ts`

```ts
// Frontmatter schema
{
  title: string          // EN
  titleEs: string        // ES
  description: string    // EN
  descriptionEs: string  // ES
  date: Date
  tags: string[]
  readTime: number       // minutos
  draft: boolean
}
```

---

### 6.7 Hobbies

Sección ligera. 3 items con icono + nombre + descripción de 1 línea.

| Icono | EN | ES |
|---|---|---|
| 📚 | Reading — sci-fi, technical non-fiction, philosophy | Lectura — ciencia ficción, no ficción técnica, filosofía |
| 🎮 | Gaming — all genres | Gaming — todos los géneros |
| 🕹️ | Game Dev — hobby projects in Unity | Desarrollo de juegos — proyectos en Unity |

---

### 6.8 Contact

- Formulario: nombre, email, mensaje, botón enviar
- Handler: Formspree o Resend (TBD — *ver [Open Items](#11-open-items)*)
- Debajo del formulario: iconos con links a GitHub, LinkedIn, correo
- Feedback visual: estado de carga + mensaje de éxito/error

---

### 6.9 Footer

```
© 2025 Jesús Martínez García  ·  Built with Astro & ♥
[GitHub]  [LinkedIn]  [Email]
```

---

## 7. Data Schemas

### `Project`

```ts
interface Project {
  id: string
  title: string
  shortDesc: { en: string; es: string }
  longDesc:  { en: string; es: string }
  stack: string[]
  image: string           // path en /public/images/projects/
  github: string
  live?: string           // null si no tiene demo
  featured: boolean       // true en los 3 principales
  order: number           // orden dentro de featured o galería
}
```

### `Skill`

```ts
interface SkillDomain {
  domain: { en: string; es: string }
  items: string[]
  display: 'badges' | 'text-grid'
}
```

### Blog frontmatter (Content Collection)

```ts
// src/content/config.ts
const blogSchema = z.object({
  title:       z.string(),
  titleEs:     z.string(),
  description: z.string(),
  descEs:      z.string(),
  date:        z.date(),
  tags:        z.array(z.string()),
  readTime:    z.number(),
  draft:       z.boolean().default(false),
})
```

---

## 8. i18n

**Default locale:** `en`  
**Supported locales:** `en`, `es`  
**Strategy:** rutas prefijadas — `/` para EN, `/es/` para ES  
**Persistencia:** idioma guardado en `localStorage`, leído en layout base

```ts
// src/i18n/ui.ts
export const languages = { en: 'English', es: 'Español' }
export const defaultLang = 'en'

export const ui = {
  en: {
    'nav.about':    'About',
    'nav.projects': 'Projects',
    'nav.skills':   'Skills',
    'nav.blog':     'Blog',
    'nav.contact':  'Contact',
    'hero.cta1':    'View Projects',
    'hero.cta2':    'Download CV',
    'hero.tagline': 'Building intelligent systems that actually work.',
    'about.bio':    "I'm a 20-year-old Software Engineer & AI Developer from Mexico, currently studying while taking on freelance projects. I build full-stack applications and intelligent agent systems — things that actually ship, not just prototypes. I care about writing clean, secure code and delivering software that solves real problems.",
    'about.value1.title': 'Ship real things',
    'about.value1.desc':  'I build for production, not just to learn.',
    'about.value2.title': 'Full-stack + AI',
    'about.value2.desc':  'From interfaces to intelligent backends.',
    'about.value3.title': 'Security-conscious',
    'about.value3.desc':  'Safe by design, not as an afterthought.',
    // ...
  },
  es: {
    'nav.about':    'Acerca',
    'nav.projects': 'Proyectos',
    'nav.skills':   'Habilidades',
    'nav.blog':     'Blog',
    'nav.contact':  'Contacto',
    'hero.cta1':    'Ver Proyectos',
    'hero.cta2':    'Descargar CV',
    'hero.tagline': 'Construyendo sistemas inteligentes que realmente funcionan.',
    'about.bio':    'Soy un Software Engineer & AI Developer mexicano de 20 años, actualmente estudiando mientras trabajo en proyectos freelance. Construyo aplicaciones full-stack y sistemas de agentes inteligentes — cosas que realmente se entregan, no solo prototipos. Me importa escribir código limpio y seguro, y construir software que resuelva problemas reales.',
    'about.value1.title': 'Construyo cosas reales',
    'about.value1.desc':  'Para producción, no solo para aprender.',
    'about.value2.title': 'Full-stack + AI',
    'about.value2.desc':  'Desde interfaces hasta backends inteligentes.',
    'about.value3.title': 'Seguridad primero',
    'about.value3.desc':  'Seguridad desde el diseño, no como parche.',
    // ...
  }
} as const
```

**Cobertura requerida:** todos los textos de UI, títulos y descripciones de proyectos, bio, hobbies, labels del formulario.

---

## 9. File Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.astro
│   │   ├── Hero.astro
│   │   ├── About.astro
│   │   ├── ProjectCard.astro
│   │   ├── ProjectModal.astro
│   │   ├── ProjectGallery.astro
│   │   ├── SkillsGrid.astro
│   │   ├── BlogCard.astro
│   │   ├── Hobbies.astro
│   │   ├── ContactForm.astro
│   │   ├── Footer.astro
│   │   └── LanguageToggle.astro
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── es/
│   │   │   └── index.astro
│   │   ├── blog/
│   │   │   └── [slug].astro
│   │   └── es/blog/
│   │       └── [slug].astro
│   ├── content/
│   │   ├── config.ts
│   │   └── blog/           ← .md / .mdx
│   ├── data/
│   │   ├── projects.ts
│   │   └── skills.ts
│   ├── i18n/
│   │   ├── ui.ts
│   │   └── utils.ts
│   └── styles/
│       └── global.css      ← CSS tokens, reset, fuentes
├── public/
│   ├── images/projects/
│   ├── cv/                 ← CV en PDF
│   └── favicon.svg
├── astro.config.mjs
├── tailwind.config.mjs
└── tsconfig.json
```

---

## 10. Acceptance Criteria

Cada sección se considera **done** cuando cumple:

| # | Criterio | Verificación |
|---|---|---|
| AC-01 | El toggle EN/ES cambia todo el contenido sin reload | Manual |
| AC-02 | 3 cards featured + 6 en galería, todas con datos reales | Manual |
| AC-03 | Modal de galería abre, muestra info completa y cierra con ESC | Manual |
| AC-04 | Formulario de contacto envía y muestra feedback | Manual + Formspree |
| AC-05 | Lighthouse ≥ 95 en las 4 métricas | `npx lighthouse` |
| AC-06 | Sin errores en TypeScript (`tsc --noEmit`) | CI |
| AC-07 | Responsive en 320px, 768px, 1024px, 1440px | DevTools |
| AC-08 | Navegable por teclado completo | Manual |
| AC-09 | OG image y meta description presentes en todas las páginas | Browser inspector |
| AC-10 | Build de Vercel pasa sin warnings críticos | CI/CD log |

---

## 11. Open Items

Decisiones pendientes bloqueantes antes de implementar:

| ID | Item | Bloqueante para |
|---|---|---|
| OI-01 | Definir los 9 proyectos con título, desc EN/ES, stack, links e imagen | Section 6.4, Task P-* |
| OI-02 | Foto o ilustración para el Hero | Section 6.2 |
| OI-03 | ~~Bio redactada en EN y ES (3-4 líneas)~~ ✅ | ~~Section 6.3~~ |
| OI-04 | PDF del CV | Section 6.2 (CTA Descargar CV) |
| OI-05 | Dominio a usar en Vercel | Deploy |
| OI-06 | Handler de formulario: Formspree o Resend | Section 6.8 |
| OI-07 | ¿Hay artículos de blog ya escritos? | Section 6.6 |
| OI-08 | Cuáles 3 proyectos van como featured | Section 6.4 |

---

## 12. Implementation Tasks

Ordenadas por fase. Cada task es implementable de forma independiente por un agente o dev.

### Fase 1 — Setup

- [ ] **S-01** Init proyecto Astro con TypeScript y Tailwind
- [ ] **S-02** Configurar CSS tokens en `global.css` (paleta, tipografía, espaciado)
- [ ] **S-03** Integrar Google Fonts (Outfit, Inter, JetBrains Mono)
- [ ] **S-04** Configurar i18n en `astro.config.mjs` (locales en/es, defaultLocale)
- [ ] **S-05** Crear `src/i18n/ui.ts` con todas las strings EN/ES
- [ ] **S-06** Crear `BaseLayout.astro` con head, meta tags, OG, hreflang

### Fase 2 — Shell del sitio

- [ ] **SH-01** Implementar `Navbar.astro` con links, toggle idioma y CTA
- [ ] **SH-02** Implementar `LanguageToggle.astro` con persistencia en localStorage
- [ ] **SH-03** Implementar `Footer.astro`
- [ ] **SH-04** Crear `pages/index.astro` y `pages/es/index.astro` con layout

### Fase 3 — Secciones estáticas

- [ ] **SEC-01** Implementar `Hero.astro` (con typewriter effect como Astro Island)
- [ ] **SEC-02** Implementar `About.astro` con bio placeholder
- [ ] **SEC-03** Implementar `SkillsGrid.astro` con datos de `src/data/skills.ts`
- [ ] **SEC-04** Implementar `Hobbies.astro`
- [ ] **SEC-05** Implementar `ContactForm.astro` con handler TBD

### Fase 4 — Proyectos

- [ ] **P-01** Definir `Project` interface y poblar `src/data/projects.ts` *(requiere OI-01)*
- [ ] **P-02** Implementar `ProjectCard.astro` (featured)
- [ ] **P-03** Implementar `ProjectGallery.astro` (grid compacto)
- [ ] **P-04** Implementar `ProjectModal.astro` con lógica open/close + ESC
- [ ] **P-05** Integrar todo en sección Projects con lógica featured/gallery split

### Fase 5 — Blog

- [ ] **B-01** Definir Content Collection schema en `src/content/config.ts`
- [ ] **B-02** Implementar `BlogCard.astro`
- [ ] **B-03** Crear `pages/blog/[slug].astro` y versión ES
- [ ] **B-04** Integrar sección Blog en landing (últimos 3 posts)
- [ ] **B-05** Feature flag para ocultar sección si no hay posts *(requiere OI-07)*

### Fase 6 — Polish & Performance

- [ ] **PF-01** Instalar GSAP + plugins necesarios (`ScrollTrigger`, `TextPlugin`) como Astro Island
- [ ] **PF-02** Timeline de entrada del Hero (stagger: avatar → nombre → rol → CTAs)
- [ ] **PF-03** ScrollTrigger en cada sección — fade + slide-up al entrar en viewport
- [ ] **PF-04** Typewriter en el rol del Hero con GSAP `TextPlugin`
- [ ] **PF-05** Hover effects: glow en cards, elevación, overlay en featured
- [ ] **PF-06** Animación de apertura/cierre del modal de proyectos
- [ ] **PF-07** Scroll-spy en Navbar con ScrollTrigger
- [ ] **PF-04** Optimización de imágenes (Astro Image + .webp)
- [ ] **PF-05** Auditoría Lighthouse — ajustar hasta ≥ 95
- [ ] **PF-06** Testing de accesibilidad (teclado, contraste)

### Fase 7 — Deploy

- [ ] **D-01** Conectar repo GitHub → Vercel
- [ ] **D-02** Configurar variables de entorno (Formspree/Resend key)
- [ ] **D-03** Configurar dominio custom *(requiere OI-05)*
- [ ] **D-04** Verificar sitemap.xml y robots.txt generados
- [ ] **D-05** Smoke test en producción de todas las secciones y el toggle i18n

---

*Este documento debe actualizarse cada vez que cambie una decisión de diseño, stack o contenido. El código siempre debe ser consistente con lo que está aquí.*