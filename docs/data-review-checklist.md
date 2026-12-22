# Data review checklist

## Blueprint transcription

- [ ] Initiative identity matches the printed Blueprint table.
- [ ] Pillar and strategic action are correct.
- [ ] Objective, description, intended outcome, target, timeline, and lead agencies preserve the source meaning.
- [ ] Lead-agency lists are complete against the printed `LEAD AGENCY (IES)` line, including any wrapped continuation line on the next printed row.
- [ ] No truncated lead-agency tokens remain (for example bare `Private` instead of `Private Sector` / `Private Sectors`).
- [ ] PDF plural forms are preserved where the source uses them (for example `Private Sectors`).
- [ ] Printed page is recorded and visually checked.
- [ ] Horizon classification matches Table 5.1 totals.
- [ ] No current implementation claim was inferred from the 2023 Blueprint.

## Current evidence pilot

- [ ] Every current claim is tied to a directly opened, dated source.
- [ ] The source names the exact initiative, programme, project, or KPI.
- [ ] Original and revised targets remain distinguishable.
- [ ] Status wording does not exceed the evidence.
- [ ] Missing evidence appears as `No current evidence`.
- [ ] A non-pilot initiative is described as unreviewed, not as having no evidence.
- [ ] Every update cites a source identifier present on the same initiative record.
- [ ] Every source records publisher, publication date, access date, type, supported fields, and confidence.
- [ ] Outcome values retain their measurement period and a comparability caveat where needed.
- [ ] No percentage complete is inferred from unlike indicators or elapsed time.
- [ ] Exactly two pilot initiatives are selected from each pillar.

## Release checks

- [ ] `npm run check:content` (includes lead-agency truncation and audited wrap-line regressions)
- [ ] `npm run lint`
- [ ] `npm run check:site`
- [ ] `npm run check:analytics` (after `npm run build:production` when validating `dist/`)
- [ ] `npm run build:local` or `npm run build:production` as appropriate
- [ ] canonical English routes and legacy BM entry points inspected
- [ ] light and dark themes inspected
- [ ] keyboard expansion and filters inspected
- [ ] 320px, 390px, tablet, and desktop widths inspected
- [ ] no PCDS-specific copy or old domain remains in user-facing output
- [ ] About `/updates/` Source section shows the 2023 bibliographic citation (PDF not hosted in this repo; no InvestSarawak PDF link)
- [ ] About page lists the seven outcomes and Table 4.2 phase targets as original 2023 commitments from the Sarawak Digital Economy Blueprint 2030
- [ ] Printed Blueprint pages remain recorded on each initiative and are not shown on collapsed or expanded cards
- [ ] About header does not show `2023 Blueprint baseline · Site updated`; `LAST_UPDATED` still drives sitemap `lastmod` and JSON-LD `dateModified`
