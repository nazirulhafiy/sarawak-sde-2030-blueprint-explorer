import { BLUEPRINT_OUTCOMES, LAST_UPDATED, ROADMAP_PHASES } from "./blueprintData.js";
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
          <p className="tracker-last-updated baseline-freshness">
            {copy.header.baselineRelease} {LAST_UPDATED}
          </p>
        </header>
        <section className="methodology-sections">
          <article className="blueprint-outcomes" id="blueprint-outcomes">
            <h2>{copy.outcomes.title}</h2>
            <p className="baseline-source-note">{copy.outcomes.source}</p>
            <ol>
              {BLUEPRINT_OUTCOMES.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ol>
          </article>
          <article className="roadmap-phases" id="roadmap-phases">
            <h2>{copy.roadmap.title}</h2>
            <p className="baseline-source-note">{copy.roadmap.source}</p>
            <div className="roadmap-phase-grid">
              {ROADMAP_PHASES.map((phase) => (
                <section key={phase.year}>
                  <h3>{phase.year} · {phase.name}</h3>
                  <ul>
                    {phase.targets.map((target) => (
                      <li key={target}>{target}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </article>
          <article className="naming-note" id="naming-note">
            <h2>{copy.namingNote.title}</h2>
            <p>{copy.namingNote.body}</p>
          </article>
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
