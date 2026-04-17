const skills = [
  'C#',
  '.NET',
  'ASP.NET Core MVC',
  'SQL Server',
  'JavaScript',
  'HTML',
  'CSS',
  'React',
  'Vue.js',
  'Nuxt.js',
  'WPF / MVVM',
  'Git'
];

const strengths = [
  {
    title: 'Backend sólido',
    text: 'Construcción de lógica de negocio clara, mantenible y pensada para crecer.'
  },
  {
    title: 'Frontend prolijo',
    text: 'Interfaces limpias, responsive y enfocadas en una experiencia simple para el usuario.'
  },
  {
    title: 'Base técnica fuerte',
    text: 'Buenas prácticas, código ordenado y resolución de problemas reales con enfoque práctico.'
  }
];

const projects = [
  {
    title: 'Sistema de gestión académica',
    description:
      'Aplicación en ASP.NET Core MVC 8 para administrar alumnos y profesores, con formularios, persistencia en SQL Server y una estructura preparada para seguir creciendo.',
    stack: 'ASP.NET Core MVC · C# · SQL Server',
    tag: 'Backend + CRUD'
  },
  {
    title: 'App de procesamiento de texto',
    description:
      'Proyecto .NET con foco en código limpio, patrones de diseño, SOLID, estrategia de ordenamiento y arquitectura testeable.',
    stack: '.NET · WPF · MVVM · C#',
    tag: 'Arquitectura'
  },
  {
    title: 'Interfaces web modernas',
    description:
      'Desarrollo y mejora de pantallas con Vue, Nuxt y Vuetify, resolviendo lógica de negocio, tablas dinámicas y flujos centrados en el usuario.',
    stack: 'Vue.js · Nuxt.js · Vuetify',
    tag: 'Frontend'
  }
];

const services = [
  'Desarrollo de aplicaciones web',
  'Mantenimiento y mejora de sistemas existentes',
  'Creación de interfaces modernas y responsive',
  'Integración con bases de datos SQL Server'
];

export default function GiovanniPortfolio() {
  return (
    <div className="portfolio-shell">
      <div className="background-glow background-glow--one" />
      <div className="background-glow background-glow--two" />

      <main className="portfolio">
        <section className="hero section">
          <div className="hero__content">
            <span className="eyebrow">Portfolio personal</span>
            <h1 className="hero__title">
              Juan Terzano <span>Desarrollador Full Stack</span>
            </h1>
            <p className="hero__description">
              Desarrollo aplicaciones web y de escritorio con foco en código prolijo,
              lógica clara y soluciones reales. Combino backend, frontend y bases de datos
              para construir productos útiles, mantenibles y listos para crecer.
            </p>

            <div className="hero__actions">
              <a className="button button--primary" href="#proyectos">
                Ver proyectos
              </a>
              <a className="button button--secondary" href="#contacto">
                Contactarme
              </a>
            </div>

            <div className="hero__stats">
              <div className="stat-card">
                <strong>C# + .NET</strong>
                <span>Base principal de desarrollo</span>
              </div>
              <div className="stat-card">
                <strong>SQL Server</strong>
                <span>Modelado y persistencia de datos</span>
              </div>
              <div className="stat-card">
                <strong>Frontend moderno</strong>
                <span>React, Vue, Nuxt, HTML y CSS</span>
              </div>
            </div>
          </div>

          <aside className="hero-panel">
            <div className="hero-panel__badge">Disponible para proyectos freelance</div>
            <div className="hero-panel__card">
              <div className="hero-panel__visual">
                <div className="visual-orb visual-orb--large" />
                <div className="visual-orb visual-orb--small" />
                <div className="visual-grid" />
              </div>

              <div className="hero-panel__info">
                <div>
                  <p className="label">Ubicación</p>
                  <p className="value">Argentina, Lomas de Zamora</p>
                </div>
                <div>
                  <p className="label">Especialidad</p>
                  <p className="value">Backend + Frontend + Bases de datos</p>
                </div>
                <div>
                  <p className="label">Objetivo</p>
                  <p className="value">Construir productos sólidos y crecer como freelance</p>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <section className="section section-grid">
          <article className="panel panel--about">
            <span className="eyebrow">Perfil</span>
            <h2>Sobre mí</h2>
            <p>
              Me gusta resolver problemas con tecnología y transformar ideas en aplicaciones
              funcionales. Busco combinar diseño simple, buena experiencia de uso y una base
              técnica fuerte para entregar soluciones que realmente sirvan.
            </p>
          </article>

          <article className="panel panel--skills">
            <span className="eyebrow">Stack</span>
            <h2>Tecnologías</h2>
            <div className="chip-list">
              {skills.map((skill) => (
                <span key={skill} className="chip">
                  {skill}
                </span>
              ))}
            </div>
          </article>
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <span className="eyebrow">Fortalezas</span>
              <h2>Qué puedo aportar</h2>
            </div>
            <p>
              Un perfil versátil para participar en distintas etapas del desarrollo, desde la
              lógica del sistema hasta la experiencia final del usuario.
            </p>
          </div>

          <div className="strength-grid">
            {strengths.map((item) => (
              <article key={item.title} className="panel feature-card">
                <div className="feature-card__icon">✦</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="proyectos" className="section">
          <div className="section-header">
            <div>
              <span className="eyebrow">Trabajo</span>
              <h2>Proyectos destacados</h2>
            </div>
            <p>
              Una selección de trabajos que muestran mi enfoque en arquitectura, desarrollo y
              construcción de soluciones reales.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article key={project.title} className="panel project-card">
                <span className="project-card__tag">{project.tag}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-card__footer">{project.stack}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section services-section">
          <div className="section-header">
            <div>
              <span className="eyebrow">Servicios</span>
              <h2>Cómo puedo ayudarte</h2>
            </div>
            <p>
              Ideal para proyectos pequeños, mejoras de sistemas existentes o una primera web
              profesional para mostrar tu trabajo.
            </p>
          </div>

          <div className="services-list">
            {services.map((service) => (
              <div key={service} className="service-item">
                <span className="service-item__check">✓</span>
                <span>{service}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="contacto" className="section contact-section">
          <div className="contact-card panel">
            <span className="eyebrow">Contacto</span>
           {/* */}<h2>Contactame:</h2> 
            <p>
              Estoy abierto a proyectos, colaboraciones o propuestas laborales. Si querés una
              página, una mejora en un sistema o ayuda con desarrollo, podemos hablar.
            </p>

            <div className="contact-grid">
              <a className="contact-item" href="mailto:jmterzano@gmail.com">
                <span className="contact-item__label">Email</span>
                <strong>jmterzano@gmail.com</strong>
              </a>
              <a className="contact-item" href="https://www.linkedin.com/in/juan-matias-terzano-/" target="_blank" rel="noreferrer">
                <span className="contact-item__label">LinkedIn</span>
                <strong>www.linkedin.com/in/juan-matias-terzano-/</strong>
              </a>
              <a className="contact-item" href="https://github.com/jmterzano" target="_blank" rel="noreferrer">
                <span className="contact-item__label">GitHub</span>
                <strong>github.com/jmterzano</strong>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
