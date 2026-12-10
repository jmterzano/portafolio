import { useEffect, useMemo, useState } from "react";
import MiniJuanAvatar from "./components/MiniJuanAvatar.jsx";
import MiniJuanChat from "./components/MiniJuanChat.jsx";
import { portfolioData } from "../shared/professionalProfile.js";

function Icon({ name, size = 18 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (name === "arrow") return <svg {...common}><path d="M5 12h13" /><path d="m13 6 6 6-6 6" /></svg>;
  if (name === "external") return <svg {...common}><path d="M14 5h5v5" /><path d="m19 5-9 9" /><path d="M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" /></svg>;
  if (name === "download") return <svg {...common}><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></svg>;
  if (name === "mail") return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
  if (name === "github") return <svg {...common}><path d="M15 22v-3.9c.04-1.02-.31-2.02-1-2.77 3.28-.36 6.73-1.61 6.73-7.3a5.7 5.7 0 0 0-1.5-3.95A5.28 5.28 0 0 0 19.1.2S17.91-.18 15 1.78a13.22 13.22 0 0 0-6 0C6.1-.18 4.9.2 4.9.2a5.28 5.28 0 0 0-.13 3.88A5.7 5.7 0 0 0 3.27 8c0 5.68 3.44 6.95 6.72 7.3a3.8 3.8 0 0 0-1 2.76V22" /><path d="M9 19c-3 .9-3-1.5-4.2-1.8" /></svg>;
  if (name === "linkedin") return <svg {...common}><path d="M6.5 9.5V18" /><path d="M6.5 6.5v.01" /><path d="M10.5 18v-5.1a3.4 3.4 0 0 1 6.8 0V18" /></svg>;
  if (name === "menu") return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
  if (name === "close") return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>;
  if (name === "plus") return <svg {...common}><path d="M12 5v14M5 12h14" /></svg>;
  if (name === "check") return <svg {...common}><path d="m5 12 4 4L19 6" /></svg>;
  return null;
}

function usePageMotion() {
  useEffect(() => {
    document.documentElement.classList.add("js-ready");
    const revealTargets = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" },
    );

    revealTargets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("js-ready");
    };
  }, []);
}

function useScrollSpy(sections) {
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const targets = sections.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-24% 0px -62% 0px", threshold: [0.05, 0.3, 0.6] },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [sections]);

  return activeSection;
}

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function SectionHeading({ id, label, title, copy, align = "left" }) {
  return (
    <div className={`section-heading section-heading--${align}`} data-reveal>
      <span className="section-kicker">{label}</span>
      <h2 id={id}>{title}</h2>
      {copy ? <p>{copy}</p> : null}
    </div>
  );
}

function LanguageSwitch({ locale }) {
  const href = locale === "es" ? "/en/" : "/";
  return (
    <a className="language-switch" href={href} lang={locale === "es" ? "en" : "es"} aria-label={locale === "es" ? "Switch to English" : "Cambiar a español"}>
      <span>{locale === "es" ? "ES" : "EN"}</span>
      <span className="language-switch__divider">/</span>
      <span className="language-switch__muted">{locale === "es" ? "EN" : "ES"}</span>
    </a>
  );
}

function Header({ content, locale, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand-mark" href="#inicio" aria-label={`${content.brand.name} - ${content.brand.role}`}>
          <span className="brand-mark__monogram">JT</span>
          <span className="brand-mark__label">juan<span>.build</span></span>
        </a>

        <nav className={`primary-nav ${menuOpen ? "primary-nav--open" : ""}`} aria-label={locale === "en" ? "Primary navigation" : "Navegación principal"}>
          {content.navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? "is-active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <LanguageSwitch locale={locale} />
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen((current) => !current)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero({ content }) {
  const { brand, hero } = content;

  return (
    <section id="inicio" className="hero-section section-anchor">
      <div className="hero-section__copy" data-reveal>
        <div className="availability-pill"><span />{brand.availability}</div>
        <p className="hero-eyebrow">{hero.eyebrow}</p>
        <h1>{hero.title}</h1>
        <p className="hero-lead">{hero.lead}</p>
        <div className="hero-actions">
          <button className="button button--lime" type="button" onClick={() => scrollToId("trayectoria")}>
            {hero.primaryAction}<Icon name="arrow" />
          </button>
          <button className="button button--ghost" type="button" onClick={() => scrollToId("mini-juan")}>
            <span className="button__avatar"><MiniJuanAvatar compact /></span>{hero.secondaryAction}
          </button>
        </div>
        <div className="hero-indicators">
          {hero.indicators.map((indicator) => (
            <div className="hero-indicator" key={indicator.label}>
              <strong>{indicator.value}</strong>
              <span>{indicator.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-console" data-reveal>
        <div className="hero-console__grain" />
        <div className="hero-console__header">
          <span>PROFILE_SIGNAL</span>
          <span className="hero-console__live"><i /> LIVE</span>
        </div>
        <div className="hero-console__content">
          <div className="hero-console__avatar"><MiniJuanAvatar /></div>
          <div className="hero-console__message">
            <span>MINI JUAN</span>
            <p>{content.miniJuan.intro}</p>
            <button type="button" onClick={() => scrollToId("mini-juan")}>{content.hero.secondaryAction}<Icon name="arrow" size={16} /></button>
          </div>
        </div>
        <div className="hero-console__metrics">
          <span><i /> C# / .NET</span>
          <span><i /> SQL SERVER</span>
          <span><i /> FULL STACK</span>
        </div>
      </div>
    </section>
  );
}

function About({ content }) {
  const { about } = content;

  return (
    <section className="about-section section-shell" aria-labelledby="about-title">
      <SectionHeading id="about-title" label={about.label} title={about.title} />
      <div className="about-layout">
        <article className="about-story panel" data-reveal>
          <p>{about.copy}</p>
          <blockquote>{about.quote}</blockquote>
        </article>
        <div className="education-list" data-reveal>
          {about.education.map((item, index) => (
            <article className="education-card" key={item.title}>
              <span>0{index + 1}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.institution}</p>
              </div>
              <small>{item.detail}</small>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience({ content }) {
  const [openExperience, setOpenExperience] = useState(0);
  const isEnglish = content.locale === "en";

  return (
    <section id="trayectoria" className="experience-section section-shell section-anchor" aria-labelledby="experience-title">
      <SectionHeading
        id="experience-title"
        label="02 / EXPERIENCIA"
        title={isEnglish ? "Experience with systems that have to keep moving." : "Experiencia en sistemas que tienen que seguir funcionando."}
        copy={isEnglish ? "A path across .NET backend, full-stack delivery, legacy modernization, data, and technical leadership." : "Un recorrido entre backend .NET, entrega full stack, modernización de legacy, datos y liderazgo técnico."}
      />
      <div className="timeline" data-reveal>
        {content.experience.map((entry, index) => {
          const isOpen = index === openExperience;
          const panelId = `experience-panel-${index}`;
          return (
            <article className={`timeline-item ${isOpen ? "timeline-item--open" : ""}`} key={`${entry.company}-${entry.period}`}>
              <div className="timeline-item__line"><span /></div>
              <button type="button" className="timeline-item__trigger" onClick={() => setOpenExperience(isOpen ? -1 : index)} aria-expanded={isOpen} aria-controls={panelId}>
                <span className="timeline-item__period">{entry.period}</span>
                <span className="timeline-item__company">{entry.company}{entry.current ? <em>{isEnglish ? "current" : "actual"}</em> : null}</span>
                <span className="timeline-item__role">{entry.role}</span>
                <span className="timeline-item__summary">{entry.summary}</span>
                <span className="timeline-item__toggle"><Icon name="plus" size={17} /></span>
              </button>
              <div className="timeline-item__details" id={panelId} hidden={!isOpen}>
                <ul>
                  {entry.details.map((detail) => <li key={detail}><Icon name="check" size={16} />{detail}</li>)}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Projects({ content }) {
  const [openProject, setOpenProject] = useState(0);
  const isEnglish = content.locale === "en";

  return (
    <section id="proyectos" className="projects-section section-shell section-anchor" aria-labelledby="projects-title">
      <SectionHeading
        id="projects-title"
        label="03 / PROYECTOS"
        title={isEnglish ? "Selected work, explained with technical context." : "Trabajo seleccionado, explicado con contexto técnico."}
        copy={isEnglish ? "Each card focuses on the type of problem, the technology used, and the way it was approached." : "Cada tarjeta pone el foco en el tipo de problema, la tecnología usada y la forma de encararlo."}
      />
      <div className="project-grid">
        {content.projects.map((project, index) => {
          const isOpen = openProject === index;
          const panelId = `project-panel-${index}`;
          return (
            <article className={`project-card ${isOpen ? "project-card--open" : ""}`} data-reveal key={project.title}>
              <div className="project-card__head">
                <span>{project.tag}</span>
                <span className="project-card__index">0{index + 1}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-card__stack">
                {project.stack.map((item) => <span key={item}>{item}</span>)}
              </div>
              <button className="text-button" type="button" onClick={() => setOpenProject(isOpen ? -1 : index)} aria-expanded={isOpen} aria-controls={panelId}>
                {isEnglish ? (isOpen ? "Hide details" : "View details") : (isOpen ? "Ocultar detalles" : "Ver detalles")}
                <Icon name="arrow" size={16} />
              </button>
              <div className="project-card__details" id={panelId} hidden={!isOpen}>
                <ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Skills({ content }) {
  const isEnglish = content.locale === "en";
  return (
    <section className="skills-section section-shell" aria-labelledby="skills-title">
      <SectionHeading id="skills-title" label="04 / STACK" title={isEnglish ? "Technology is only useful when it serves the system." : "La tecnología sirve cuando está al servicio del sistema."} />
      <div className="skills-layout">
        {content.skillGroups.map((group) => (
          <article className="skill-group" data-reveal key={group.label}>
            <h3>{group.label}</h3>
            <div>{group.items.map((item) => <span key={item}>{item}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Services({ content }) {
  const isEnglish = content.locale === "en";
  return (
    <section id="servicios" className="services-section section-shell section-anchor" aria-labelledby="services-title">
      <SectionHeading
        id="services-title"
        label="05 / SERVICIOS"
        title={isEnglish ? "Technical support for products that need to move forward." : "Acompañamiento técnico para productos que necesitan avanzar."}
        copy={isEnglish ? "For a web product, an existing system, a complex integration, or a focused technical improvement." : "Para un producto web, un sistema existente, una integración compleja o una mejora técnica puntual."}
      />
      <div className="services-grid">
        {content.services.map((service) => (
          <article className="service-card" data-reveal key={service.number}>
            <span>{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <button type="button" onClick={() => scrollToId("contacto")} aria-label={`${isEnglish ? "Contact Juan about" : "Contactar a Juan sobre"} ${service.title}`}>
              <Icon name="arrow" />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact({ content }) {
  const { brand, contact } = content;

  return (
    <section id="contacto" className="contact-section section-anchor" aria-labelledby="contact-title">
      <div className="contact-section__glow" />
      <div className="contact-section__inner" data-reveal>
        <span className="section-kicker">{contact.label}</span>
        <h2 id="contact-title">{contact.title}</h2>
        <p>{contact.copy}</p>
        <div className="contact-actions">
          <a className="button button--lime" href={`mailto:${brand.email}`}><Icon name="mail" />{contact.mailAction}</a>
          <a className="button button--ghost" href={brand.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" />{contact.profileAction}<Icon name="external" size={14} /></a>
          <a className="contact-cv" href={contact.cvHref} download><Icon name="download" />{contact.cvAction}</a>
        </div>
      </div>
    </section>
  );
}

export default function App({ locale = "es" }) {
  const content = portfolioData[locale] ?? portfolioData.es;
  const sectionIds = useMemo(() => content.navigation.map((item) => item.id), [content.navigation]);
  const activeSection = useScrollSpy(sectionIds);
  usePageMotion();

  useEffect(() => {
    document.documentElement.lang = content.locale;
    document.title = content.meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", content.meta.description);
  }, [content]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">{locale === "en" ? "Skip to content" : "Saltar al contenido"}</a>
      <div className="ambient-grid" aria-hidden="true" />
      <div className="ambient-orb ambient-orb--one" aria-hidden="true" />
      <div className="ambient-orb ambient-orb--two" aria-hidden="true" />
      <Header content={content} locale={locale} activeSection={activeSection} />
      <main id="main-content">
        <div className="site-frame">
          <Hero content={content} />
          <About content={content} />
          <Experience content={content} />
          <Projects content={content} />
          <Skills content={content} />
          <Services content={content} />
          <section id="mini-juan" className="mini-juan-section section-shell section-anchor" aria-labelledby="mini-juan-title">
            <SectionHeading id="mini-juan-title" label={content.miniJuan.sectionLabel} title={content.miniJuan.title} />
            <MiniJuanChat content={content.miniJuan} locale={locale} />
          </section>
        </div>
        <Contact content={content} />
      </main>
      <footer className="site-footer">
        <div className="site-frame site-footer__inner">
          <span>© {new Date().getFullYear()} {content.brand.name}</span>
          <span>{content.footer}</span>
          <a href={content.brand.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
        </div>
      </footer>
    </div>
  );
}
