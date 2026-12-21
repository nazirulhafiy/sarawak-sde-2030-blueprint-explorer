import { getAppEnvironment } from "./environment.js";
import { getUiCopy } from "./localization.js";
import { EnvironmentBadge } from "./SiteControls.jsx";
import SiteFooter from "./SiteFooter.jsx";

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
          {copy.methodologyPage.sections.map(([title, text, id]) => (
            <article id={id} key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </section>
        <SiteFooter copy={copy} currentPage="updates" language={language} onNavigate={onNavigate} />
      </main>
      <EnvironmentBadge environment={getAppEnvironment()} copy={copy} />
    </div>
  );
}
