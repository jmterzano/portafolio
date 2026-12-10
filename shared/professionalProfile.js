// Single editable source of truth for the public portfolio and Mini Juan.
// Keep this file limited to professional information Juan has approved for publication.

export const portfolioData = {
  es: {
    locale: "es",
    meta: {
      title: "Juan Matías Terzano | Software Engineer",
      description:
        "Portfolio de Juan Matías Terzano, Software Engineer especializado en C#, .NET, SQL Server y modernización de sistemas.",
    },
    navigation: [
      { id: "inicio", label: "Inicio" },
      { id: "trayectoria", label: "Trayectoria" },
      { id: "proyectos", label: "Proyectos" },
      { id: "servicios", label: "Servicios" },
      { id: "mini-juan", label: "Mini Juan" },
      { id: "contacto", label: "Contacto" },
    ],
    brand: {
      name: "Juan Matías Terzano",
      role: "Software Engineer · .NET / Full Stack",
      availability: "Abierto a conversar sobre oportunidades y proyectos",
      location: "Buenos Aires, Argentina",
      email: "jmterzano@gmail.com",
      linkedin: "https://www.linkedin.com/in/juan-matias-terzano-/",
      github: "https://github.com/jmterzano",
    },
    hero: {
      eyebrow: "FULL STACK / .NET ENGINEER",
      title: "Software sólido, desde la lógica hasta la experiencia.",
      lead:
        "Diseño, modernizo y evoluciono productos digitales con foco en C#, .NET, SQL Server y una entrega técnica que se pueda mantener en el tiempo.",
      primaryAction: "Explorar trayectoria",
      secondaryAction: "Hablar con Mini Juan",
      portraitAlt: "Retrato de Juan con anteojos transparentes y remera negra",
      indicators: [
        { value: "5+", label: "años construyendo software" },
        { value: ".NET", label: "backend y sistemas legacy" },
        { value: "SQL", label: "datos, análisis y procesos" },
      ],
    },
    about: {
      label: "01 / PERFIL",
      title: "Construyo con criterio técnico y mirada de producto.",
      copy:
        "Soy Software Engineer con experiencia en backend y full stack. Trabajo con C#, .NET/.NET Core, SQL Server e integraciones REST/SOAP, participando desde el análisis hasta la validación y el soporte. Me interesan especialmente la modernización de sistemas, la arquitectura clara y las mejoras que simplifican el trabajo de los equipos.",
      quote: "Código claro. Sistemas que evolucionan. Entregas que resisten el uso real.",
      education: [
        {
          title: "Técnico Superior en Programación",
          institution: "Universidad Tecnológica Nacional",
          detail: "2023",
        },
        {
          title: "Licenciatura en Tecnologías Digitales",
          institution: "Universidad de la Ciudad de Buenos Aires",
          detail: "En curso",
        },
        {
          title: "Inglés B2",
          institution: "Nivel intermedio",
          detail: "Comunicación profesional",
        },
      ],
    },
    experience: [
      {
        period: "2026 — Actualidad",
        company: "Correo Argentino",
        role: "Desarrollador Backend .NET",
        summary:
          "Mantenimiento y evolución de aplicaciones críticas en C#/.NET para procesos logísticos.",
        details: [
          "Análisis de código, datos y reglas de negocio en sistemas legacy.",
          "Consultas, análisis de información y soporte sobre bases SQL Server de gran volumen.",
          "Desarrollo backend sobre requerimientos técnicos y tickets, priorizando continuidad operativa.",
        ],
        current: true,
      },
      {
        period: "2025 — 2026",
        company: "America Virtual",
        role: "Desarrollador Full Stack",
        summary:
          "Desarrollo y mejora continua de aplicaciones web con .NET, C#, JavaScript y React.",
        details: [
          "Participación desde el análisis hasta la implementación de funcionalidades.",
          "Resolución de incidencias y entrega de mejoras tanto de backend como de frontend.",
          "Uso responsable de asistentes de IA para documentación, debugging y refactorización con revisión humana.",
        ],
      },
      {
        period: "2022 — 2025",
        company: "OCASA",
        role: "Desarrollador Web .NET",
        summary:
          "Modernización de aplicaciones legacy e implementación de soluciones .NET y SQL Server.",
        details: [
          "Migración de aplicaciones desde C++ a C#/.NET para mejorar mantenibilidad y escalabilidad.",
          "Trabajo con SOLID, Clean Architecture e integraciones SOAP/REST.",
          "Participación en análisis, desarrollo, pruebas, implementación, validación y soporte post salida.",
        ],
      },
      {
        period: "2021 — 2022",
        company: "Universidad Nacional de San Martín",
        role: "Desarrollador Líder .NET",
        summary:
          "Liderazgo técnico de un equipo de tres desarrolladores en proyectos .NET.",
        details: [
          "Organización de tareas, lineamientos técnicos y acompañamiento del equipo.",
          "Desarrollo de soluciones para el Ministerio de Trabajo, Empleo y Seguridad Social.",
          "Stack: Razor, C#, SQL Server, HTML y Poncho, biblioteca basada en Bootstrap.",
        ],
      },
    ],
    projects: [
      {
        tag: "BACKEND + CRUD",
        title: "Sistema de gestión académica",
        description:
          "Aplicación para administrar alumnos y profesores, con formularios, persistencia y una estructura preparada para crecer.",
        stack: ["ASP.NET Core MVC", "C#", "SQL Server"],
        details: [
          "Modelado de entidades y operaciones de alta, baja, modificación y consulta.",
          "Flujos de formularios y persistencia sobre SQL Server.",
          "Estructura MVC enfocada en mantenimiento y evolución del sistema.",
        ],
      },
      {
        tag: "ARQUITECTURA",
        title: "App de procesamiento de texto",
        description:
          "Proyecto .NET centrado en código limpio, patrones de diseño y una arquitectura testeable.",
        stack: [".NET", "WPF", "MVVM", "C#"],
        details: [
          "Aplicación de principios SOLID y patrones de diseño.",
          "Estrategias de ordenamiento y separación de responsabilidades.",
          "Interfaz de escritorio basada en WPF y MVVM.",
        ],
      },
      {
        tag: "FRONTEND",
        title: "Interfaces web modernas",
        description:
          "Desarrollo y mejora de pantallas orientadas a flujos de negocio y experiencia de usuario.",
        stack: ["Vue.js", "Nuxt.js", "Vuetify"],
        details: [
          "Resolución de lógica de negocio en interfaces web.",
          "Tablas dinámicas y estados de interacción complejos.",
          "Diseño responsive para flujos claros y mantenibles.",
        ],
      },
    ],
    skillGroups: [
      {
        label: "Backend & arquitectura",
        items: ["C#", ".NET 6 / .NET 8", "ASP.NET", "Razor Pages", "SOLID", "Clean Architecture", "REST", "SOAP / ASMX"],
      },
      {
        label: "Datos",
        items: ["SQL Server / T-SQL", "MySQL", "Oracle", "MongoDB", "Consultas y análisis"],
      },
      {
        label: "Frontend",
        items: ["JavaScript", "TypeScript", "React", "Vue.js", "HTML", "CSS"],
      },
      {
        label: "Entrega",
        items: ["Git", "GitHub", "GitLab", "Azure DevOps", "CI/CD", "SonarQube", "Jira"],
      },
    ],
    services: [
      {
        number: "01",
        title: "Aplicaciones web",
        description: "Desarrollo de productos web con backend, interfaz y datos alineados a una necesidad concreta.",
      },
      {
        number: "02",
        title: "Evolución de sistemas",
        description: "Mantenimiento, modernización y mejora de aplicaciones existentes con una mirada gradual y segura.",
      },
      {
        number: "03",
        title: "Interfaces con intención",
        description: "Pantallas responsive, claras y conectadas a flujos reales de negocio.",
      },
      {
        number: "04",
        title: "Datos e integraciones",
        description: "Trabajo con SQL Server, APIs REST/SOAP y procesos que necesitan consistencia técnica.",
      },
    ],
    miniJuan: {
      sectionLabel: "05 / ASISTENTE VIRTUAL",
      title: "Mini Juan, mi versión virtual para conocer el perfil detrás del código.",
      description:
        "Podés preguntarme por experiencia, tecnologías, proyectos o servicios. Respondo usando solamente información profesional pública y confirmada.",
      online: "Disponible para conversar",
      greeting: "¿Charlamos?",
      openChat: "Abrir el chat con Mini Juan",
      closeChat: "Cerrar el chat con Mini Juan",
      demo: "Modo demo local",
      live: "OpenAI + Netlify",
      contextTitle: "Contexto profesional público y verificado",
      conversationLabel: "Conversación con Mini Juan",
      suggestionsLabel: "Preguntas sugeridas",
      assistantLabel: "MJ",
      visitorLabel: "VOS",
      unavailableError: "Mini Juan no está disponible en este momento.",
      intro:
        "Hola, soy Mini Juan: una versión virtual basada en mi perfil profesional. Puedo contarte sobre mi experiencia, stack, proyectos y cómo podría ayudar en un desafío técnico.",
      placeholder: "Preguntale algo a Mini Juan...",
      send: "Enviar",
      thinking: "Mini Juan está pensando",
      speaking: "Mini Juan está respondiendo",
      offline: "La respuesta se interrumpió",
      suggestions: [
        "¿Cuál es tu experiencia principal?",
        "¿En qué tecnologías trabajás?",
        "Contame sobre tu experiencia con sistemas legacy",
        "¿Qué servicios freelance ofrecés?",
      ],
      privacy: "No compartas información sensible. El historial queda solo durante esta sesión en tu navegador.",
    },
    contact: {
      label: "06 / CONTACTO",
      title: "¿Hablamos de tu próximo desafío?",
      copy:
        "Estoy disponible para conversar sobre oportunidades, colaboraciones y proyectos donde una base técnica clara haga la diferencia.",
      mailAction: "Escribirme por email",
      profileAction: "Ver LinkedIn",
      cvAction: "Descargar CV",
      cvHref: "/cv/Juan-Matias-Terzano-CV-ES.pdf",
    },
    footer: "Diseñado y desarrollado por Juan Matías Terzano.",
  },
  en: {
    locale: "en",
    meta: {
      title: "Juan Matías Terzano | Software Engineer",
      description:
        "Portfolio of Juan Matías Terzano, a Software Engineer specializing in C#, .NET, SQL Server, and legacy system modernization.",
    },
    navigation: [
      { id: "inicio", label: "Home" },
      { id: "trayectoria", label: "Experience" },
      { id: "proyectos", label: "Projects" },
      { id: "servicios", label: "Services" },
      { id: "mini-juan", label: "Mini Juan" },
      { id: "contacto", label: "Contact" },
    ],
    brand: {
      name: "Juan Matías Terzano",
      role: "Software Engineer · .NET / Full Stack",
      availability: "Open to discussing opportunities and projects",
      location: "Buenos Aires, Argentina",
      email: "jmterzano@gmail.com",
      linkedin: "https://www.linkedin.com/in/juan-matias-terzano-/",
      github: "https://github.com/jmterzano",
    },
    hero: {
      eyebrow: "FULL STACK / .NET ENGINEER",
      title: "Solid software, from business logic to experience.",
      lead:
        "I design, modernize, and evolve digital products with a focus on C#, .NET, SQL Server, and technical delivery that stays maintainable over time.",
      primaryAction: "Explore experience",
      secondaryAction: "Talk to Mini Juan",
      portraitAlt: "Portrait of Juan wearing clear glasses and a black T-shirt",
      indicators: [
        { value: "5+", label: "years building software" },
        { value: ".NET", label: "backend and legacy systems" },
        { value: "SQL", label: "data, analysis, and processes" },
      ],
    },
    about: {
      label: "01 / PROFILE",
      title: "I build with technical judgment and a product mindset.",
      copy:
        "I am a Software Engineer with backend and full-stack experience. I work with C#, .NET/.NET Core, SQL Server, and REST/SOAP integrations across analysis, validation, and support. I am particularly interested in modernizing systems, keeping architecture clear, and delivering improvements that make teams' work simpler.",
      quote: "Clear code. Evolving systems. Delivery that survives real use.",
      education: [
        {
          title: "Technical Degree in Programming",
          institution: "Universidad Tecnológica Nacional",
          detail: "2023",
        },
        {
          title: "Bachelor's Degree in Digital Technologies",
          institution: "Universidad de la Ciudad de Buenos Aires",
          detail: "In progress",
        },
        {
          title: "English B2",
          institution: "Intermediate proficiency",
          detail: "Professional communication",
        },
      ],
    },
    experience: [
      {
        period: "2026 — Present",
        company: "Correo Argentino",
        role: ".NET Backend Developer",
        summary:
          "Maintenance and evolution of critical C#/.NET applications for logistics processes.",
        details: [
          "Analysis of code, data, and business rules in legacy systems.",
          "Querying, information analysis, and support for high-volume SQL Server databases.",
          "Backend development from technical requirements and tickets, prioritizing operational continuity.",
        ],
        current: true,
      },
      {
        period: "2025 — 2026",
        company: "America Virtual",
        role: "Full-Stack Developer",
        summary:
          "Web application development and continuous improvement using .NET, C#, JavaScript, and React.",
        details: [
          "Participation from analysis through feature implementation.",
          "Incident resolution and incremental backend and frontend improvements.",
          "Responsible use of AI assistants for documentation, debugging, and refactoring with human review.",
        ],
      },
      {
        period: "2022 — 2025",
        company: "OCASA",
        role: ".NET Web Developer",
        summary:
          "Legacy application modernization and .NET and SQL Server solution delivery.",
        details: [
          "Migration of applications from C++ to C#/.NET to improve maintainability and scalability.",
          "Work with SOLID, Clean Architecture, and SOAP/REST integrations.",
          "Participation in analysis, development, testing, deployment, validation, and post-release support.",
        ],
      },
      {
        period: "2021 — 2022",
        company: "Universidad Nacional de San Martín",
        role: ".NET Technical Lead",
        summary:
          "Technical leadership of a three-developer team delivering .NET projects.",
        details: [
          "Task organization, technical guidelines, and team mentoring.",
          "Development of solutions for Argentina's Ministry of Labor, Employment and Social Security.",
          "Stack: Razor, C#, SQL Server, HTML, and Poncho, a Bootstrap-based library.",
        ],
      },
    ],
    projects: [
      {
        tag: "BACKEND + CRUD",
        title: "Academic management system",
        description:
          "An application for managing students and teachers, with forms, persistence, and a structure ready to grow.",
        stack: ["ASP.NET Core MVC", "C#", "SQL Server"],
        details: [
          "Entity modeling and create, read, update, and delete operations.",
          "Form flows and SQL Server persistence.",
          "An MVC structure focused on maintainability and system evolution.",
        ],
      },
      {
        tag: "ARCHITECTURE",
        title: "Text processing app",
        description:
          "A .NET project focused on clean code, design patterns, and testable architecture.",
        stack: [".NET", "WPF", "MVVM", "C#"],
        details: [
          "SOLID principles and design pattern application.",
          "Sorting strategies and separation of concerns.",
          "Desktop interface based on WPF and MVVM.",
        ],
      },
      {
        tag: "FRONTEND",
        title: "Modern web interfaces",
        description:
          "Web screen development and improvement focused on business flows and user experience.",
        stack: ["Vue.js", "Nuxt.js", "Vuetify"],
        details: [
          "Business logic problem-solving in web interfaces.",
          "Dynamic tables and complex interaction states.",
          "Responsive design for clear, maintainable workflows.",
        ],
      },
    ],
    skillGroups: [
      {
        label: "Backend & architecture",
        items: ["C#", ".NET 6 / .NET 8", "ASP.NET", "Razor Pages", "SOLID", "Clean Architecture", "REST", "SOAP / ASMX"],
      },
      {
        label: "Data",
        items: ["SQL Server / T-SQL", "MySQL", "Oracle", "MongoDB", "Querying & analysis"],
      },
      {
        label: "Frontend",
        items: ["JavaScript", "TypeScript", "React", "Vue.js", "HTML", "CSS"],
      },
      {
        label: "Delivery",
        items: ["Git", "GitHub", "GitLab", "Azure DevOps", "CI/CD", "SonarQube", "Jira"],
      },
    ],
    services: [
      {
        number: "01",
        title: "Web applications",
        description: "Digital product development with backend, interface, and data aligned to a concrete need.",
      },
      {
        number: "02",
        title: "System evolution",
        description: "Maintenance, modernization, and improvement of existing applications through a safe, incremental approach.",
      },
      {
        number: "03",
        title: "Intentional interfaces",
        description: "Responsive, clear screens connected to real business workflows.",
      },
      {
        number: "04",
        title: "Data & integrations",
        description: "Work with SQL Server, REST/SOAP APIs, and processes that need technical consistency.",
      },
    ],
    miniJuan: {
      sectionLabel: "05 / VIRTUAL ASSISTANT",
      title: "Mini Juan, my virtual version for meeting the person behind the code.",
      description:
        "Ask me about experience, technologies, projects, or services. I answer only with public, confirmed professional information.",
      online: "Ready to chat",
      greeting: "Shall we chat?",
      openChat: "Open chat with Mini Juan",
      closeChat: "Close chat with Mini Juan",
      demo: "Local demo mode",
      live: "OpenAI + Netlify",
      contextTitle: "Public, verified professional context",
      conversationLabel: "Conversation with Mini Juan",
      suggestionsLabel: "Suggested questions",
      assistantLabel: "MJ",
      visitorLabel: "YOU",
      unavailableError: "Mini Juan is unavailable right now.",
      intro:
        "Hi, I'm Mini Juan: a virtual version based on my professional profile. I can tell you about my experience, stack, projects, and how I could help with a technical challenge.",
      placeholder: "Ask Mini Juan something...",
      send: "Send",
      thinking: "Mini Juan is thinking",
      speaking: "Mini Juan is replying",
      offline: "The reply was interrupted",
      suggestions: [
        "What is your main experience?",
        "Which technologies do you work with?",
        "Tell me about your legacy systems experience",
        "Which freelance services do you offer?",
      ],
      privacy: "Do not share sensitive information. History stays only in your browser for this session.",
    },
    contact: {
      label: "06 / CONTACT",
      title: "Shall we talk about your next challenge?",
      copy:
        "I am available to discuss opportunities, collaborations, and projects where a clear technical foundation makes the difference.",
      mailAction: "Email me",
      profileAction: "View LinkedIn",
      cvAction: "Download résumé",
      cvHref: "/cv/Juan-Matias-Terzano-Software-Engineer-EN.pdf",
    },
    footer: "Designed and developed by Juan Matías Terzano.",
  },
};

export function getMiniJuanKnowledge(locale = "es") {
  const profile = portfolioData[locale] ?? portfolioData.es;
  const experience = profile.experience
    .map((entry) => `${entry.period} | ${entry.company} | ${entry.role}: ${entry.summary} Details: ${entry.details.join(" ")}`)
    .join("\n");
  const projects = profile.projects
    .map((project) => `${project.title}: ${project.description} Stack: ${project.stack.join(", ")}. Details: ${project.details.join(" ")}`)
    .join("\n");
  const skills = profile.skillGroups
    .map((group) => `${group.label}: ${group.items.join(", ")}`)
    .join("\n");
  const services = profile.services
    .map((service) => `${service.title}: ${service.description}`)
    .join("\n");

  return `
Name: ${profile.brand.name}
Professional role: ${profile.brand.role}
Professional summary: ${profile.about.copy}

EXPERIENCE
${experience}

PROJECTS
${projects}

SKILLS
${skills}

SERVICES
${services}

EDUCATION
${profile.about.education.map((item) => `${item.title}, ${item.institution}, ${item.detail}`).join("\n")}
  `.trim();
}
