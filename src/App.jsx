import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Trans, useTranslation } from "react-i18next";
import { FiArrowDown, FiArrowDownRight, FiArrowUp, FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMapPin, FiMenu, FiX } from "react-icons/fi";
import { CERTIFICATION_LINKS, CONTACT, PROJECTS_META } from "./constants";
import portrait from "./assets/photo.jpg";

const projectImages = import.meta.glob("./assets/projects/project-*.jpg", {
  eager: true, import: "default", query: "?url",
});
const certificateImages = import.meta.glob("./assets/projects/C*.jpeg", {
  eager: true, import: "default", query: "?url",
});
const projectOrder = [6, 4, 0, 1, 5, 3, 2];
const navItems = ["projects", "experiences", "about", "contact"];

const aboutComponents = {
  highlight: <strong />,
  emsiLink: <a href="https://emsi.ma/" />,
  munisysLink: <a href="https://www.munisys.net.ma/" />,
  eurafricLink: <a href="https://www.eurafric-information.com/" />,
  ...Object.fromEntries(
    "emsi munisys eurafric spring react ant sqlServer angular bootstrap mysql cnn flutter python cpp csharp java django flask tensorflow javascript node sql plsql nosql postgres mongo".split(" ").map((name) => [name, <span key={name} />]),
  ),
};

function Navigation() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  function handleEscape(event) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      toggle.current?.focus();
    }
  }

  function followLink(id) {
    document.getElementById(id)?.focus({ preventScroll: true });
    setOpen(false);
  }

  return (
    <header className="site-header" onKeyDown={handleEscape}>
      <div className="header-inner shell">
        <a className="wordmark" href="#hero" aria-label={t("nav.home")} onClick={() => followLink("hero")}>
          <span aria-hidden="true">/</span> ImFix
        </a>
      <button ref={toggle} className="menu-toggle" type="button" aria-controls="site-navigation"
        aria-expanded={open} aria-label={t("nav.toggleMenu")} onClick={() => setOpen((previous) => !previous)}>
        {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
      </button>
        <nav id="site-navigation" className={open ? "navigation is-open" : "navigation"} aria-label={t("redesign.navigation")}>
          {navItems.map((id) => <a key={id} href={`#${id}`} onClick={() => followLink(id)}>{t(`nav.${id}`)}</a>)}
        </nav>
        <div className="header-controls">
          <div className="language" role="group" aria-label={t("language.label")}>
            {["fr", "en"].map((language) => (
              <button key={language} type="button" lang={language} aria-label={t(`redesign.${language}`)}
                aria-pressed={i18n.resolvedLanguage === language} onClick={() => i18n.changeLanguage(language)}>
                {t(`language.${language}`)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

function Section({ id, title, subtitle, children, className = "" }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className={`section ${className}`}>
      <header className="section-heading">
        <h2 id={`${id}-title`}>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </header>
      {children}
    </section>
  );
}

Section.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

function Tags({ items }) {
  return <ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

Tags.propTypes = { items: PropTypes.arrayOf(PropTypes.string).isRequired };

function ProjectList() {
  const { t } = useTranslation();
  const projects = t("projects.items", { returnObjects: true });

  return (
    <Section id="projects" title={t("projects.title")} subtitle={t("redesign.projectsIntro")}>
      <div className="project-grid">
        {projectOrder.map((index, position) => {
          const { title, description } = projects[index];
          const { link, previewLink, technologies } = PROJECTS_META[index];
          return (
            <article className={position === 0 ? "project featured" : "project"} key={index}>
              <img className="project-image" src={projectImages[`./assets/projects/project-${index + 1}.jpg`]} alt="" loading="lazy" />
              <div className="project-copy">
                <h3>{title}</h3>
                <ul className="project-details">{description.map((line) => <li key={line}>{line}</li>)}</ul>
                <Tags items={technologies} />
                <div className="project-links">
                  <a href={link} aria-label={`GitHub · ${title}`}><FiGithub aria-hidden="true" /> GitHub</a>
                  {previewLink && <a href={previewLink} aria-label={`${t("projects.buttons.live")} · ${title}`}>{t("projects.buttons.live")} <FiArrowUpRight aria-hidden="true" /></a>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function ExperienceList() {
  const { t } = useTranslation();
  const experiences = t("experiences.items", { returnObjects: true });
  return (
    <Section id="experiences" title={t("experiences.title")} subtitle={t("experiences.subtitle")}>
      <div className="experience-list">
        {experiences.map(({ year, role, company, description, technologies, link }) => (
          <article className="experience" key={`${year}-${company}`}>
            <p className="date">{year}</p>
            <div>
              <h3>{role}</h3>
              <p className="company">{company}</p>
              {description.map((line) => <p key={line}>{line}</p>)}
              <Tags items={technologies} />
              {link && <a className="text-link" href={link}>{t("projects.buttons.live")} <FiArrowUpRight aria-hidden="true" /></a>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export default function App() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage || "fr";
    document.title = t("meta.title");
    for (const [selector, key] of [
      ['meta[name="description"]', "description"],
      ['meta[property="og:title"]', "ogTitle"],
      ['meta[property="og:description"]', "ogDescription"],
    ]) {
      document.querySelector(selector)?.setAttribute("content", t(`meta.${key}`));
    }
  }, [i18n.resolvedLanguage, t]);

  return (
    <>
      <a className="skip-link" href="#main">{t("redesign.skip")}</a>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <section className="hero shell" id="hero" tabIndex={-1} aria-labelledby="hero-title">
          <div className="hero-content">
            <h1 id="hero-title">Jennah <span>Imad</span></h1>
            <p className="hero-role">{t("redesign.role")}</p>
            <p className="hero-summary">{t("about.subtitle")}</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">{t("redesign.seeProjects")} <FiArrowDownRight aria-hidden="true" /></a>
              <a className="button" href={`${import.meta.env.BASE_URL}Resume.pdf`} download={t("hero.resumeFileName")}>{t("hero.cta")} <FiDownload aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="portrait">
            <img src={portrait} alt="Jennah Imad" fetchPriority="high" />
            <figcaption><FiMapPin aria-hidden="true" /> {t("contact.values.address")}</figcaption>
          </figure>
          <a href="#projects" className="hero-next" aria-label={t("redesign.seeProjects")}><FiArrowDown aria-hidden="true" /></a>
        </section>
        <div className="shell">
          <ProjectList />
          <ExperienceList />
          <Section id="technologies" title={t("experiences.skillsTitle")} subtitle={t("technologies.subtitle")}>
            <dl className="skill-grid">
              {t("experiences.skills", { returnObjects: true }).map(({ label, items }) => (
                <div key={label}><dt>{label}</dt><dd><Tags items={items} /></dd></div>
              ))}
            </dl>
          </Section>
          <Section id="timeline" title={t("timeline.title")} subtitle={t("timeline.subtitle")}>
            <ol className="timeline">
              {[...t("timeline.items", { returnObjects: true })].reverse().map(({ title, company, start, end, description, technologies }) => (
                <li key={`${start}-${title}`}>
                  <p className="date">{start === end ? <time>{start}</time> : `${start} – ${end}`}</p>
                  <div><h3>{title}</h3><p className="company">{company}</p><p>{description}</p><Tags items={technologies} /></div>
                </li>
              ))}
            </ol>
          </Section>
          <Section id="about" title={t("about.title")} subtitle={t("about.subtitle")}>
            <div className="about-copy">
              {t("about.sections", { returnObjects: true }).map((line, index) => (
                <p key={index}><Trans i18nKey={`about.sections.${index}`} defaults={line} components={aboutComponents} /></p>
              ))}
              <p>{t("hero.description")}</p>
            </div>
          </Section>
          <Section id="certification" title={t("certifications.title")} subtitle={t("certifications.subtitle")}>
            <ul className="certificate-list">
              {t("certifications.items", { returnObjects: true }).map(({ title, issuer }, index) => (
                <li key={title}>
                  <a href={CERTIFICATION_LINKS[index]}>
                    <img src={certificateImages[`./assets/projects/C${index + 1}.jpeg`]} alt="" loading="lazy" />
                    <span><strong>{title}</strong><small>{issuer}</small></span><FiArrowUpRight aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </Section>
          <Section id="contact" title={t("contact.title")} subtitle={t("contact.subtitle")} className="contact">
            <address>
              <a className="contact-email" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(t("contact.email.subject"))}&body=${encodeURIComponent(t("contact.email.body"))}`}>{CONTACT.email} <FiArrowUpRight aria-hidden="true" /></a>
              <div className="contact-links">
                <a href={`tel:${CONTACT.phoneNo.replace(/\s/g, "")}`}>{CONTACT.phoneNo}</a>
                <a href={CONTACT.linkedin}><FiLinkedin aria-hidden="true" /> LinkedIn</a>
                <a href={CONTACT.github}><FiGithub aria-hidden="true" /> GitHub</a>
              </div>
            </address>
          </Section>
        </div>
      </main>
      <footer className="footer shell">
        <span>{t("footer.copyright", { year: new Date().getFullYear() })}</span>
        <span>{t("footer.credits")} · <a href="https://stormix.co/">Anas Mazouni</a></span>
        <a href="#hero">{t("redesign.backToTop")} <FiArrowUp aria-hidden="true" /></a>
      </footer>
    </>
  );
}
