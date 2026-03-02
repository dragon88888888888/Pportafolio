                                                                                                                                                        
  src/data/projects.ts                                                                                                                                     
                                                                                                                                                         
  Ahí editas los 7 proyectos. Por cada uno tienes:                                                                                                         
                                                                                                                                                         
  {
    id: 'serenity',
    github: 'https://github.com/TU-USUARIO/serenity',  // link GitHub
    live: 'https://tu-deploy.vercel.app',               // link live (o undefined)
    image: '/images/projects/serenity.webp',            // path a la imagen
    ...
  }

  ---
  Imagenes

  Coloca los archivos en:
  public/images/projects/

  El nombre debe coincidir con el id del proyecto:

  ┌────────────────────────────────────────┬───────────────┐
  │                Archivo                 │   Proyecto    │
  ├────────────────────────────────────────┼───────────────┤
  │ public/images/projects/edu-activa.webp │ Edu-Activa    │
  ├────────────────────────────────────────┼───────────────┤
  │ public/images/projects/sql-agent.webp  │ SQL Agent     │
  ├────────────────────────────────────────┼───────────────┤
  │ public/images/projects/serenity.webp   │ Serenity      │
  ├────────────────────────────────────────┼───────────────┤
  │ public/images/projects/vrm-avatar.webp │ 3D VRM Avatar │
  ├────────────────────────────────────────┼───────────────┤
  │ public/images/projects/thincrs.webp    │ Thincr's      │
  ├────────────────────────────────────────┼───────────────┤
  │ public/images/projects/paia.webp       │ PAIA          │
  ├────────────────────────────────────────┼───────────────┤
  │ public/images/projects/nova.webp       │ Nova App      │
  └────────────────────────────────────────┴───────────────┘

  Formato recomendado: .webp (más ligero). Si tienes .png o .jpg también funcionan, solo cambia la extensión en projects.ts.

  Si no hay imagen, el sitio ya tiene un fallback que muestra las iniciales del proyecto con el gradiente rojo/morado.

  ---
  Links — ejemplo de edición en projects.ts

  {
    id: 'paia',
    github: undefined,
    live: 'https://paia-LINK-REAL.vercel.app',  // reemplaza esto
    ...
  },
  {
    id: 'serenity',
    github: 'https://github.com/tu-usuario/serenity',  // reemplaza esto
    live: undefined,
    ...
  },
  {
    id: 'thincrs',
    live: 'https://thincrs.com',  // reemplaza con el link real
    ...
  },

> y los personales?                                                                                                                                        
                    
● Los links personales están hardcodeados en 3 componentes. Todos dicen placeholder — solo búscalos y reemplázalos:                                        
                                                                                                                                                         
  src/components/About.astro                                                                                                                               
                                                                                                                                                         
  href="https://github.com/placeholder"                                                                                                                    
  href="https://linkedin.com/in/placeholder"                                                                                                             
  href="mailto:placeholder@email.com"

  src/components/ContactForm.astro

  href="https://github.com/placeholder"
  href="https://linkedin.com/in/placeholder"
  href="mailto:placeholder@email.com"

  src/components/Footer.astro

  href="https://github.com/placeholder"
  href="https://linkedin.com/in/placeholder"
  href="mailto:placeholder@email.com"

  ---
  Tambien en src/layouts/BaseLayout.astro hay meta tags de OG con URL placeholder:
  hreflang="en" href="https://jmg.dev/"
  hreflang="es" href="https://jmg.dev/es/"
  Esos los actualizas cuando tengas el dominio definitivo.

  Y el CV descargable va en:
  public/cv/cv.pdf
  El boton del Hero ya apunta a /cv.pdf — solo pon el archivo ahi.