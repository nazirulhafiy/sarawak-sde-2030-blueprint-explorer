# Product Notes

## Product

The sde2030.com Blueprint Explorer (canonical site title in `data/site.json`) is an independent public-interest interface for the Sarawak Digital Economy Blueprint 2030.

The complete Blueprint baseline is the current product. Implementation evidence is intentionally deferred until coverage and maintenance capacity are broad enough for a separate tracking function.

The interface uses the PCDS V2 design system as a visual reference. It keeps
the SDE product identity, data model, routes, and evidence boundary. It does
not use PCDS project content or implementation claims.

## Audience

- Sarawakians looking for a clear overview of the Blueprint
- researchers, journalists, policy watchers, and civic readers
- the maintainer, who needs a structured baseline for later evidence-backed updates

## Stage 1 experience

- scan-first summary metrics
- a horizontally scrollable pillar filter that includes the roadmap-phase picker at the end of the strip, and a text search field that shows the magnifying-glass icon, aligned on one row at desktop widths and stacked cleanly on mobile
- search that matches name, objective, description, action, pillar, target, outcomes, lead agencies, timeline, and horizon
- expandable initiative cards; duplicate titles such as the two `Data Centre and Services` records stay distinguishable by pillar, horizon, timeline, and original target
- five colour-coded, display-only pillar classification pills in the same card-header role as the PCDS tracker's Sector and Enabler pills
- original objectives, descriptions, intended outcomes, targets, timelines, and lead agencies on expanded cards; printed Blueprint pages remain in the baseline dataset
- a skip link as the first tab stop, and a visible keyboard focus outline on initiative cards
- seven headline outcomes and Table 4.2 roadmap phase targets on the About page, labelled as 2023 Blueprint baseline commitments
- a visible `2023 Blueprint baseline · Site updated` line using `LAST_UPDATED` on the About page
- English interface routes, with previous BM entry points temporarily serving the English experience
- baseline and methodology route explaining the evidence boundary
- static pre-rendering, direct routes, theme control, and responsive layouts
- a localized Back to top control on both routes, using a compact arrow-only button on mobile
- route-specific search metadata, including a home title and description that name the 2023 Sarawak Digital Economy Blueprint, 106 initiatives, and 5 pillars; English-only `hreflang` links, structured data, and a validated sitemap whose `lastmod` and JSON-LD `dateModified` follow `LAST_UPDATED`

## Deferred implementation research

- the existing evidence pilot remains stored locally and validated
- no evidence statuses, observations, source links or pilot metrics appear in the current explorer
- future implementation tracking should launch as a clearly separate function with sustainable coverage
- no delivery percentage or milestone completion ratio is calculated from Blueprint commitments

## Product principles

- Preserve the Blueprint's published hierarchy and wording materially.
- Keep baseline commitments separate from current evidence.
- Never infer completion or failure from a passed timeline.
- Avoid visual or textual cues that imply government affiliation.
- Keep the interface useful before attempting comprehensive live-status research.

## Planned stages

1. Complete Blueprint Explorer with all 106 initiatives.
2. Refine the baseline explorer and its Blueprint navigation.
3. Restore the BM experience after its reader-facing copy and route metadata have been reviewed.
4. Consider a separate implementation tracker when reliable sources and maintenance capacity allow.
