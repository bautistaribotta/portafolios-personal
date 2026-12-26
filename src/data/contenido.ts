export type Proyecto = {
  nombre: string
  descripcion: string
  imagen: string
  ancho: number
  alto: number
  enlace: string
  enVivo?: string
  /** Ficha de la app en la App Store */
  tienda?: string
  /** Página para descargar el instalador */
  descarga?: string
  codigo?: string
  tecnologias: string[]
  enDesarrollo?: boolean
  /** Mockup que muestra la captura en la sección de proyectos */
  dispositivo: "laptop" | "celular"
  /** Color (oklch) que tiñe el fondo mientras el proyecto está activo */
  tinte: string
  /** Captura vertical para el mockup de celular (sin extensión, en /img) */
  imagenVertical?: string
  /** Pantallas para recorrer en el visor. La primera es la misma que `imagen` */
  capturas?: { imagen: string; titulo: string }[]
}

export type GrupoHabilidades = {
  titulo: string
  principales: string[]
  aprendiendo: string[]
}

export const navegacion = [
  { id: "about", etiqueta: "Sobre mí" },
  { id: "skills", etiqueta: "Habilidades" },
  { id: "projects", etiqueta: "Proyectos" },
  { id: "contact", etiqueta: "Contacto" },
] as const

export const redes = {
  github: "https://github.com/bautistaribotta",
  linkedin: "https://www.linkedin.com/in/bautistaribotta/",
  email: "mailto:bautistaribotta@hotmail.com",
}

export const habilidades: GrupoHabilidades[] = [
  {
    titulo: "Lenguajes",
    principales: ["Python", "Java", "JavaScript"],
    aprendiendo: ["TypeScript"],
  },
  {
    titulo: "Frontend",
    principales: ["HTML", "CSS", "Tailwind", "React", "React Native", "Expo"],
    aprendiendo: ["Astro", "Vite"],
  },
  {
    titulo: "Backend & DB",
    principales: ["MySQL", "Django", "SQLite"],
    aprendiendo: ["Spring Boot", "Supabase", "PostgreSQL"],
  },
  {
    titulo: "Herramientas",
    principales: ["Git", "GitHub", "Gemini CLI", "Claude Code", "Antigravity", "Codex"],
    aprendiendo: ["Cloudflare", "Tienda Nube"],
  },
]

export const proyectos: Proyecto[] = [
  {
    nombre: "Southern Honey Group",
    dispositivo: "laptop",
    tinte: "oklch(0.78 0.15 75)",
    descripcion:
      "Aplicación web para una productora de miel, con gestión de productos y visualización de datos.",
    imagen: "captura-productora-de-miel-webapp",
    ancho: 1600,
    alto: 900,
    enlace: "https://bautistaribotta.pythonanywhere.com/",
    enVivo: "https://bautistaribotta.pythonanywhere.com/",
    codigo: "https://github.com/bautistaribotta/southern-honey-group-app",
    tecnologias: ["Python", "Django", "JavaScript", "HTML", "CSS"],
  },
  {
    nombre: "Neda Solar Energy",
    dispositivo: "laptop",
    tinte: "oklch(0.86 0.16 95)",
    descripcion:
      "Colaborador en la página web de una empresa instaladora de paneles solares en la ciudad de La Plata.",
    imagen: "captura-neda-solar-energy",
    ancho: 1600,
    alto: 900,
    enlace: "https://neda.com.ar/",
    enVivo: "https://neda.com.ar/",
    tecnologias: ["React", "Tailwind", "HTML", "CSS"],
  },
  {
    nombre: "Frencia",
    dispositivo: "celular",
    tinte: "oklch(0.88 0.19 125)",
    imagenVertical: "captura-ios-app-frencia-vertical",
    descripcion:
      "App mobile para iOS y Android para entrenar en el gimnasio: armá tus rutinas, seguí cada serie con temporizador de descanso, revisá tu historial y compartí el resumen de cada entrenamiento.",
    imagen: "captura-ios-app-frencia",
    ancho: 1920,
    alto: 1080,
    enlace: "https://frencia.fit",
    tecnologias: ["React Native", "Expo Go", "TypeScript", "Supabase", "PostgreSQL"],
    enDesarrollo: true,
  },
  {
    nombre: "La Esquina",
    dispositivo: "laptop",
    tinte: "oklch(0.75 0.17 145)",
    descripcion:
      "Trabajo freelance: sistema de escritorio para una verdulería, conectado a sus balanzas Systel Cuora Max. Actualiza los precios en todas las balanzas, trae las ventas del día y da a cada usuario acceso solo a lo que le corresponde. Parte de la lógica del frontend la reciclé de otros proyectos míos.",
    imagen: "captura-la-esquina-productos",
    ancho: 1600,
    alto: 900,
    enlace: "https://github.com/bautistaribotta/verduleria-la-esquina-instaladores",
    descarga: "https://github.com/bautistaribotta/verduleria-la-esquina-instaladores/releases/latest",
    tecnologias: ["Python", "pywebview", "React", "TypeScript", "SQLite", "Tailwind"],
    capturas: [
      { imagen: "captura-la-esquina-productos", titulo: "Productos" },
      { imagen: "captura-la-esquina-secciones", titulo: "Secciones" },
      { imagen: "captura-la-esquina-ventas", titulo: "Ventas" },
      { imagen: "captura-la-esquina-venta-detalle", titulo: "Detalle de venta" },
      { imagen: "captura-la-esquina-balanzas", titulo: "Balanzas" },
      { imagen: "captura-la-esquina-contrasenas", titulo: "Contraseñas" },
    ],
  },
  {
    nombre: "Frencia Web",
    dispositivo: "laptop",
    tinte: "oklch(0.82 0.18 130)",
    descripcion:
      "Versión web de Frencia pensada para escritorio: planificá tus rutinas con arrastrar y soltar y revisá tu historial y progreso, sincronizado con la app mobile.",
    imagen: "captura-web-frencia",
    ancho: 1440,
    alto: 810,
    enlace: "https://app.frencia.fit",
    enVivo: "https://app.frencia.fit",
    tecnologias: ["React", "TypeScript", "Vite", "Supabase", "Cloudflare"],
  },
  {
    nombre: "Frencia Landing",
    dispositivo: "laptop",
    tinte: "oklch(0.85 0.17 120)",
    descripcion:
      "Landing page pública de Frencia, optimizada para SEO y rendimiento, que lleva a la app web y a las tiendas de la app mobile.",
    imagen: "captura-landing-frencia",
    ancho: 1440,
    alto: 786,
    enlace: "https://frencia.fit",
    enVivo: "https://frencia.fit",
    codigo: "https://github.com/bautistaribotta/frencia-landing",
    tecnologias: ["Astro", "React", "Tailwind", "TypeScript", "Cloudflare"],
  },
  {
    nombre: "Gestoapp",
    dispositivo: "celular",
    tinte: "oklch(0.7 0.12 20)",
    imagenVertical: "captura-app-gestoapp-vertical",
    descripcion:
      "App mobile para iOS y Android que funciona como gestograma digital para obstetricia: calcula edad gestacional y fecha probable de parto, y permite llevar un registro de pacientes.",
    imagen: "captura-app-gestoapp",
    ancho: 1920,
    alto: 1080,
    enlace: "https://apps.apple.com/ar/app/gestoapp-gestograma-digital/id6838320215",
    tienda: "https://apps.apple.com/ar/app/gestoapp-gestograma-digital/id6838320215",
    codigo: "https://github.com/bautistaribotta/gestoapp",
    tecnologias: ["React Native", "Expo Go", "TypeScript", "SQLite"],
  },
  {
    nombre: "Rubén Curto Apicultura",
    dispositivo: "laptop",
    tinte: "oklch(0.72 0.14 60)",
    descripcion:
      "Sistema de gestión para un acopio apícola construido sobre la base del software de Southern Honey Group, con nuevas funcionalidades para el tratamiento de marcos y cera estampada.",
    imagen: "captura-ruben-curto-inicio",
    ancho: 1600,
    alto: 900,
    enlace: "https://github.com/bautistaribotta/ruben-curto-apicultura",
    codigo: "https://github.com/bautistaribotta/ruben-curto-apicultura",
    tecnologias: ["Python", "Django", "MySQL", "JavaScript", "HTML", "CSS"],
  },
  {
    nombre: "Acopiadora de Miel",
    dispositivo: "laptop",
    tinte: "oklch(0.68 0.13 50)",
    descripcion:
      "Sistema de gestión completo para una acopiadora de miel, incluyendo control de inventario, proveedores y ventas.",
    imagen: "captura-acopiadora-miel",
    ancho: 1602,
    alto: 882,
    enlace: "https://github.com/bautistaribotta/acopiadora_de_miel",
    codigo: "https://github.com/bautistaribotta/acopiadora_de_miel",
    tecnologias: ["Python", "MySQL", "Tkinter"],
  },
  {
    nombre: "Claudia Arias",
    dispositivo: "laptop",
    tinte: "oklch(0.74 0.1 350)",
    descripcion:
      "Colaborador en la tienda online de indumentaria de Claudia Arias, con modificaciones básicas de HTML y CSS sobre Tienda Nube.",
    imagen: "captura-claudia-arias",
    ancho: 1600,
    alto: 900,
    enlace: "https://www.claudiaarias.com.ar/",
    enVivo: "https://www.claudiaarias.com.ar/",
    tecnologias: ["Tienda Nube", "HTML", "CSS"],
  },
  {
    nombre: "SHG Scaner",
    dispositivo: "celular",
    tinte: "oklch(0.82 0.16 85)",
    imagenVertical: "captura-app-scaner-vertical",
    descripcion:
      "App mobile para iOS y Android que complementa el sistema de Southern Honey Group: registra en el campo los tambores de miel escaneando su código de barras y las pesadas de cera, funciona sin conexión y exporta cada carga a CSV para importarla en la web.",
    imagen: "captura-app-scaner",
    ancho: 1920,
    alto: 1080,
    enlace: "https://github.com/bautistaribotta/southern-honey-group-scaner",
    codigo: "https://github.com/bautistaribotta/southern-honey-group-scaner",
    tecnologias: ["React Native", "Expo", "TypeScript", "SQLite"],
  },
  {
    nombre: "Portafolio Personal",
    dispositivo: "laptop",
    tinte: "oklch(0.7 0.13 160)",
    descripcion:
      "Este mismo sitio web, diseñado y desarrollado buscando aplicar conocimientos. Ahora con React y shadcn/ui.",
    imagen: "captura-pagina-web",
    ancho: 1600,
    alto: 900,
    enlace: "https://bautistaribotta.com",
    enVivo: "https://bautistaribotta.com",
    codigo: "https://github.com/bautistaribotta/portafolios-personal",
    tecnologias: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  },
]
