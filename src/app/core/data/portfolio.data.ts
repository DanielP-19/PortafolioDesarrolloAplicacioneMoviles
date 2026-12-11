import { PortfolioData } from '../models/portfolio.models';

/**
 * CONTENIDO DEL PORTAFOLIO.
 * Todo lo que se muestra en el sitio se edita desde este archivo.
 */
export const PORTFOLIO: PortfolioData = {
  profile: {
    name: 'Daniel Pimentel',
    firstName: 'Daniel',
    lastName: 'Pimentel',
    initials: 'DP',
    role: 'Desarrollo de software · Soporte técnico',
    tagline:
      'Combino el desarrollo, la tecnología y la resolución de problemas para crear soluciones funcionales y mejorar la forma en que las personas interactúan con ella.',
    description:
      'Desarrollador de software y técnico de soporte en Panamá Oeste. Me enfoco en crear soluciones simples, funcionales y fáciles de mantener.',
    location: 'Panamá Oeste, Panamá',
    availability: 'Disponible para trabajo remoto o híbrido',
    email: 'juanpimentel1916@gmail.com',
    resumeUrl: '/files/CV-Daniel-Pimentel.pdf',
    socials: [
      { label: 'GitHub', url: 'https://github.com/DanielP-19', kind: 'github' },
      { label: 'Correo', url: 'mailto:juanpimentel1916@gmail.com', kind: 'email' },
    ],
    focus: ['Entender', 'Construir', 'Resolver'],
    manifesto:
      'Analizar cada situación, comprender qué necesita y encontrar la mejor manera de convertir una idea o un problema en una solución funcional.',
  },
  about: {
    eyebrow: '01 — Sobre mí',
    title: 'Aprender haciendo, resolver con criterio.',
    paragraphs: [
      'Soy Daniel Pimentel, desarrollador de software y técnico de soporte en Panamá Oeste. Me interesa entender cómo funcionan las cosas por dentro para construir soluciones simples que resuelvan problemas reales.',
      'Trabajo con Angular, TypeScript y Firebase, y tengo experiencia en soporte técnico, redes y mantenimiento de equipos. Esa combinación me ayuda a ver cada proyecto desde dos lados: la persona que lo usa y la tecnología que lo sostiene.',
      'Busco mi primera oportunidad como desarrollador, o proyectos freelance, donde pueda aportar, aprender de un equipo y seguir creciendo con buenas prácticas.',
    ],
    quote: 'Primero entender el problema; después escribir el código.',
    quoteAuthor: 'Daniel Pimentel',
    facts: [
      { label: 'Base', value: 'Panamá Oeste, Panamá' },
      { label: 'Enfoque', value: 'Desarrollo web & soporte' },
      { label: 'Disponibilidad', value: 'Remoto / Híbrido' },
    ],
  },
  skillGroups: [
    {
      title: 'Frontend',
      description: 'Interfaces, componentes y experiencia de usuario.',
      items: [
        { name: 'Angular', level: 'Básico' },
        { name: 'HTML & CSS', level: 'Avanzado' },
        { name: 'TypeScript', level: 'Básico' },
      ],
    },
    {
      title: 'Backend',
      description: 'Lógica de servidor, APIs y automatización.',
      items: [
        { name: 'Node.js', level: 'Básico' },
        { name: 'Express', level: 'Básico' },
        { name: 'Java', level: 'Intermedio' },
      ],
    },
    {
      title: 'Bases de datos',
      description: 'Modelado, consultas y persistencia de información.',
      items: [
        { name: 'Firebase Firestore', level: 'Intermedio' },
        { name: 'MySQL', level: 'Básico' },
      ],
    },
    {
      title: 'Herramientas',
      description: 'Flujo de trabajo, versionado y despliegue.',
      items: [
        { name: 'Git & GitHub', level: 'Intermedio' },
        { name: 'VS Code', level: 'Avanzado' },
        { name: 'Firebase Hosting', level: 'Básico' },
      ],
    },
    {
      title: 'Soporte y sistemas',
      description: 'Atención técnica, equipos y redes.',
      items: [
        { name: 'Soporte técnico', level: 'Avanzado' },
        { name: 'Windows / Linux', level: 'Intermedio' },
        { name: 'Redes y conectividad', level: 'Intermedio' },
        { name: 'Microsoft Office', level: 'Avanzado' },
      ],
    },
  ],
  projects: [
    {
      id: 'aiscontrol',
      title: 'AisControl | Panel administrativo',
      category: 'Aplicación web y móvil · Geolocalización',
      year: '2026',
      description:
        'AisControl es una aplicación web y móvil para supervisar la asistencia del personal técnico que trabaja en campo. Desde el teléfono, cada técnico registra su entrada y salida, y el sistema guarda la ubicación de ese registro. El panel administrativo permite consultar la información, revisar los registros en el mapa y administrar los usuarios y sus roles. Su propósito es centralizar el control de asistencia y dar visibilidad sobre el trabajo realizado fuera de la oficina, sin depender de reportes manuales.',
      problem:
        'El personal técnico pasa el día fuera de la oficina y no existía una forma centralizada de comprobar horarios y ubicación. AisControl reúne esos registros en un solo panel para consultarlos y tomar decisiones.',
      role: 'Desarrollé la aplicación completa: interfaz web y móvil, autenticación, gestión de usuarios y la base de datos en Firebase.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Firebase Authentication', 'Cloud Firestore'],
      features: [
        'Inicio de sesión con roles para administradores y técnicos',
        'Creación y administración de usuarios desde el panel',
        'Registro de entrada y salida desde el teléfono',
        'Consulta de registros y ubicación de cada técnico en el mapa',
      ],
      result:
        'Los registros de asistencia quedaron centralizados y consultables desde un solo lugar, sin depender de reportes manuales.',
      gallery: [
        {
          image: '/images/projects/aiscontrol/dashboard.jpeg',
          alt: 'Dashboard administrativo de AisControl con resumen de registros',
          caption: 'Dashboard administrativo',
          width: 1536,
          height: 1023,
        },
        {
          image: '/images/projects/aiscontrol/registro-asistencia.jpeg',
          alt: 'Registro de asistencia y ubicación de los técnicos en AisControl',
          caption: 'Registro de asistencia y ubicación',
          width: 1536,
          height: 1023,
        },
        {
          image: '/images/projects/aiscontrol/login-movil.jpeg',
          alt: 'Pantalla de inicio de sesión de AisControl en el teléfono',
          caption: 'Inicio de sesión móvil',
          width: 720,
          height: 1604,
          phone: true,
        },
        {
          image: '/images/projects/aiscontrol/inicio-movil.jpeg',
          alt: 'Pantalla de inicio de AisControl en el teléfono',
          caption: 'Inicio en el teléfono',
          width: 720,
          height: 1604,
          phone: true,
        },
      ],
    },
    {
      id: 'portafolio',
      title: 'Portafolio personal',
      category: 'Sitio web · Diseño y desarrollo',
      year: '2026',
      description:
        'Sitio editorial para presentar mi perfil, proyectos y experiencia, con contenido centralizado y formulario de contacto.',
      problem:
        'Contar con una vitrina profesional propia, rápida y fácil de actualizar, que no dependiera de plantillas genéricas.',
      role: 'Diseñé la identidad visual y desarrollé el frontend con Angular, incluyendo la integración preparada para Firestore.',
      technologies: ['Angular', 'TypeScript', 'CSS', 'Firebase', 'Firestore'],
      features: [
        'Diseño responsive con enfoque mobile-first',
        'Contenido editable desde un solo archivo de datos',
        'Formulario de contacto con Firestore y respaldo por correo',
        'Animaciones de entrada y navegación accesible',
      ],
      image: '/images/projects/portafolio.svg',
      imageAlt: 'Vista previa del portafolio de Daniel Pimentel',
    },
  ],
  experience: [
    {
      company: 'Equipsa Balboa',
      period: 'Jun 2026 — Dic 2026',
      location: 'Panamá',
      roles: ['Soporte técnico'],
      summary:
        'Gestión y soporte de la infraestructura tecnológica de la empresa, incluyendo mantenimiento de equipos, diagnóstico y resolución de incidencias, configuración de redes y administración de servicios. Atención y asistencia técnica a usuarios, gestión de dispositivos de red y seguimiento de problemas de conectividad, impresión y comunicación entre sistemas, procurando mantener los servicios tecnológicos funcionando correctamente.',
      achievements: [
        'Atención de incidencias de hardware y software para los usuarios de la empresa.',
        'Configuración y mantenimiento de la red y la conectividad.',
        'Mantenimiento preventivo y correctivo de los equipos de trabajo.',
      ],
    },
    {
      company: 'Díaz y Guardia',
      period: 'Jun 2025 — Mar 2026',
      location: 'Panamá',
      roles: ['Ayudante general'],
      summary: 'Apoyo en las tareas operativas y de logística del día a día.',
      achievements: [
        'Colaboración con el equipo en las actividades operativas de la empresa.',
        'Cumplimiento de tareas y tiempos asignados en un entorno de trabajo presencial.',
      ],
    },
  ],
  education: [
    {
      title: 'Técnico Superior en Desarrollo de Software',
      institution: 'ITSE — Instituto Técnico Superior Especializado',
      period: 'ITSE',
      description:
        'Formación técnica en desarrollo de software, bases de datos y tecnologías web.',
    },
  ],
  certifications: [],
  testimonials: [],
  articles: [],
};
