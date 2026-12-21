import { getAppEnvironment } from "./environment.js";
import { getUiCopy } from "./localization.js";
import { EnvironmentBadge } from "./SiteControls.jsx";
import SiteFooter from "./SiteFooter.jsx";

function parseMethodologySection(section) {
  const [title, text, third, fourth] = section;
  const id = typeof third === "string" ? third : undefined;
  const link = third && typeof third === "object" ? third : fourth && typeof fourth === "object" ? fourth : null;
  return { title, text, id, link };
}

export default function UpdatesPage({ language, onNavigate, headingRef, returning = false }) {
  const copy = getUiCopy(language);

  return (
    <div className={`app-shell updates-shell${returning ? " updates-shell--returning" : ""}`}>
      <main className="methodology-main updates-main">
        <header className="explorer-header">
          <p className="tracker-kicker">Sarawak Development Monitor</p>
          <h1 className="page-heading updates-title" ref={headingRef} tabIndex={-1}>
            {copy.methodologyPage.title}
          </h1>
          <p className="explorer-intro">{copy.methodologyPage.intro}</p>
        </header>
        <section className="methodology-sections">
          {copy.methodologyPage.sections.map((section) => {
            const { title, text, id, link } = parseMethodologySection(section);
            return (
              <article id={id} key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
                {link ? (
                  <p>
                    <a
                      className="methodology-external-link"
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  </p>
                ) : null}
              </article>
            );
          })}
        </section>
        <SiteFooter copy={copy} currentPage="updates" language={language} onNavigate={onNavigate} />
      </main>
      <EnvironmentBadge environment={getAppEnvironment()} copy={copy} />
    </div>
  );
}
