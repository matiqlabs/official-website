# Matiq Labs visual identity

Design proposal for the Next.js marketing site and a foundation for adjacent product surfaces. **Recommended direction: The Exception Ledger.** This document defines three complete alternatives. Select one before wiring tokens or changing UI.

The site has two jobs. Make Matiq Labs recognizable as a logistics software company, then show what QuoteMatiq contributes to a pricing decision. Use the approved copy and route structure from `MatiqLabs_Website_Revamp_Codex_Spec.md`. The visual brief starts with one freight enquiry, the information a pricing team can trust, and the detail it still needs to confirm.

## A. The Exception Ledger · recommended

**Reference:** a freight forwarder’s marked-up manifest. Think carbon-copy forms, ruled entries, bold margin notes and the single red correction that changes how a shipment gets quoted.

- **Composition.** Warm paper, dense black display serif and vermilion. Use a narrow left margin for editorial labels and align body text to a fixed baseline. The home hero pairs the approved positioning with one oversize enquiry record. At its bottom, the ledger rule breaks where the pickup date is missing. That break becomes a small annotation on the right, outside the mechanical rhythm of the table.
- **Signature move.** Show a phrase such as “53′ dry van” in the enquiry excerpt, then align the same phrase with its equipment field. A thin rule connects source and interpretation. Leave the missing pickup date visibly unresolved. Buyers can see what was carried over and what still needs human judgment.
- **Rhythm.** One wide inquiry artifact, a quiet editorial spread and then real product evidence. Use square dividers and occasional large margins to change pace. On mobile, show the source inline below the relevant field so the relationship survives without a line crossing the viewport.
- **Motion.** An annotation rule can draw once as it enters view. Keep the data and annotation readable from the first render.
- **Best fit.** The strongest story for QuoteMatiq today. It makes the transition from messy input to useful pricing context legible and gives the brand a recognizable device beyond the logo. Keep the paper flat and pristine so the design stays contemporary.

## B. The Night Dispatch Board

**Reference:** a road dispatch desk near cutoff. Think a departure board with one amber interruption, densely aligned rows and exact timestamps.

- **Composition.** Matte coal, warm white and safety orange. A condensed display face sets the main headline like information intended to be read across a room. A wide dispatch strip anchors the hero, with an enquiry on the left, extracted details in the middle and the operator’s next action at the right. The strip collapses to a vertical sequence on small screens.
- **Signature move.** Fix origin, destination and equipment to tabular columns. Shift emphasis from an entire row to the one field that requires review. Keep the action line in orange and reserve status colors for actual state.
- **Rhythm.** Alternate information-dense strips with generous dark space. Run one full-width diagnostic example on the product page, with authentic product screens framed by sparse labels.
- **Motion.** A brief row highlight follows an explicit selection. Any times are fixed values from the example or real data, with a time zone when it matters.
- **Best fit.** The most assertive launch presence. It needs careful density management and explicit scenario labels so the marketing page reads as a product explanation rather than a dispatch console.

## C. The Inland Atlas

**Reference:** a civil survey sheet where port, rail and road meet. Think surveyed lines, measured distance and a legend that makes the drawing readable.

- **Composition.** Pale mineral green, dark fir and persimmon. An expressive serif heading occupies one side of an asymmetric split. The other side shows an abstract route section with a clear legend and a parallel lane for the information moving alongside the freight. Align major page sections to a recurring route line.
- **Signature move.** Use the same origin and destination anchors across the enquiry excerpt and detail view. A dotted segment shows the unresolved detail, with a plain-language label explaining it. Keep the map schematic unless real geography matters to the explanation. Any real coordinates, distances or ETAs require a named source.
- **Rhythm.** Start spacious and progressively reveal finer diagram detail in the product walkthrough. On small screens, rotate the route into a vertical diagram. Preserve labels and ordering.
- **Motion.** An explicitly selected waypoint exposes its related record. Keep any route drawing to a single pass and skip it under reduced motion.
- **Best fit.** The widest visual vocabulary for a future suite of logistics products. For QuoteMatiq, keep the primary focus on the enquiry and its evidence so the atlas never suggests shipment tracking.

## Styling tokens

These are the exact semantic CSS custom properties to implement after selection. Bind one palette to the shared shell and primitives. The soft fills and borders serve specific roles and should carry the look across text-heavy and interactive layouts.

| Token | A · Exception Ledger | B · Night Dispatch Board | C · Inland Atlas | Role |
| --- | --- | --- | --- | --- |
| `--color-bg` | `#F6F1E7` | `#1D1B18` | `#EDF1E6` | Main canvas |
| `--color-surface` | `#FFFCF6` | `#27241F` | `#FAFCF5` | Forms and focused records |
| `--color-surface-muted` | `#ECE4D5` | `#302C25` | `#DFE7D8` | Quiet bands and table headers |
| `--color-line` | `#D5C9B7` | `#494135` | `#C3CDBC` | Decorative hairlines and optional dividers |
| `--color-line-strong` | `#827468` | `#A49883` | `#6A796B` | Control outlines and meaningful diagram edges |
| `--color-ink` | `#211E19` | `#F5EFE3` | `#182D26` | Primary text |
| `--color-ink-secondary` | `#605449` | `#C8BDAB` | `#4D6154` | Body copy and metadata |
| `--color-accent` | `#AB3324` | `#FFAA59` | `#A13F22` | Primary action and active annotation |
| `--color-accent-hover` | `#8B281D` | `#FFC17D` | `#80301A` | Hover and pressed accent |
| `--color-on-accent` | `#FFFFFF` | `#21170E` | `#FFFFFF` | Text and icons on accent fill |
| `--color-focus` | `#8B281D` | `#FFE09B` | `#80301A` | Keyboard focus outline, separated from the control by a gap |
| `--color-status-ok` | `#25583C` | `#A9D7AB` | `#25583C` | Confirmed |
| `--color-status-ok-bg` | `#E2ECE2` | `#263B2B` | `#DFEAE0` | Confirmed fill |
| `--color-status-review` | `#6C4810` | `#FFD28A` | `#6C4810` | Needs review or missing input |
| `--color-status-review-bg` | `#F4E5C2` | `#453627` | `#F4E5C2` | Review fill |
| `--color-status-error` | `#942B24` | `#FFB4A8` | `#942B24` | Failed validation or operation |
| `--color-status-error-bg` | `#F5DFD9` | `#472D2A` | `#F5DFD9` | Error fill |

Neutral states such as “Not provided” use `--color-ink-secondary` on `--color-surface-muted`. Always label state in text. Use `--color-line-strong` for a border that communicates a control or relationship. Selected rows use a strong edge and an explicit state label where selection matters. Focus is a 2px outline with 3px offset.

### Typography

Load only the selected row through `next/font/google` in the future root layout. Assign the three variables to the document and use family fallbacks with similar intent. Use the `latin` subset and `display: swap`. Keep prose in the body face, and use mono with tabular numerals for shipment IDs, ETAs, rate columns and telemetry fields. Times and units remain visible at narrow widths.

| Direction | `--font-display` | `--font-body` | `--font-mono` |
| --- | --- | --- | --- |
| A | `STIX_Two_Text` · 500 · Georgia, serif | `DM_Sans` · 400, 500, 600 · system-ui, sans-serif | `IBM_Plex_Mono` · 400, 500 · ui-monospace, monospace |
| B | `Barlow_Condensed` · 600 · Arial Narrow, sans-serif | `Atkinson_Hyperlegible_Next` · 400, 500, 600 · system-ui, sans-serif | `Space_Mono` · 400, 700 · ui-monospace, monospace |
| C | `Instrument_Serif` · 400 · Georgia, serif | `Work_Sans` · 400, 500, 600 · system-ui, sans-serif | `JetBrains_Mono` · 400, 500 · ui-monospace, monospace |

| Type token | A | B | C | Line height |
| --- | --- | --- | --- | --- |
| `--type-hero` | `clamp(2.75rem, 6.2vw, 6rem)` | `clamp(3rem, 7.6vw, 7.5rem)` | `clamp(2.875rem, 6.8vw, 6.5rem)` | `1.02` |
| `--type-section` | `clamp(2rem, 3.5vw, 3.5rem)` | `clamp(2.25rem, 4vw, 4rem)` | `clamp(2.125rem, 3.8vw, 3.75rem)` | `1.1` |
| `--type-heading` | `1.375rem` | `1.375rem` | `1.375rem` | `1.25` |
| `--type-body` | `1rem` | `1rem` | `1rem` | `1.6` |
| `--type-lead` | `1.125rem` | `1.125rem` | `1.125rem` | `1.55` |
| `--type-data` | `0.875rem` | `0.875rem` | `0.875rem` | `1.45` |
| `--type-caption` | `0.8125rem` | `0.8125rem` | `0.8125rem` | `1.45` |

Use `-0.035em` hero tracking in A, `-0.015em` in B and `-0.025em` in C. Narrative measures cap at `64ch`. Limit uppercase to compact labels that actually classify content. Give numerals room for their unit and retain leading zeros in identifiers.

### Space, geometry and motion

- **Spacing.** `--space-0` through `--space-12` map in order to `0`, `0.25rem`, `0.5rem`, `0.75rem`, `1rem`, `1.5rem`, `2rem`, `2.5rem`, `3rem`, `4rem`, `5rem`, `6rem`, `8rem`. Use `--line-width: 1px` for rules. Body paragraphs use `--space-5` between blocks. A dense row uses `--space-3` vertically and `--space-4` horizontally, with at least `2.75rem` height if actionable.
- **Grid.** `--content-max: 77.5rem` excludes outer gutters. `--gutter` is `1.25rem` below `48rem`, `2.5rem` from `48rem`, and `4rem` from `80rem`. Use 4, 8 and 12 columns at those sizes with gaps of `1rem`, `1.5rem` and `1.5rem`. `--section-space` is `4rem`, `5rem` and `7rem`. Stack split sections in reading order below `48rem`.
- **Radius.** `--radius-control` is `4px` in A, `2px` in B and `6px` in C. `--radius-panel` is `0` in A and B and `8px` in C. `--radius-media` matches `--radius-panel`. Status tags use the control radius. Use `--radius-nav: 999px` only for the existing navigation silhouette, rendered as a solid surface. Radius never signals importance.
- **Motion.** `--motion-fast: 120ms`, `--motion-standard: 180ms`, `--motion-reveal: 300ms`, `--motion-ease: cubic-bezier(0.2, 0.65, 0.25, 1)`. Use only for changes in focus, selection and disclosure, plus a single reveal of the signature visual if useful. With reduced motion, show its final static state and switch controls without animated travel.
- **Contrast.** Target at least 4.5:1 for text and 3:1 for meaningful borders and focus indicators against adjacent surfaces. Verify all composited and interactive states in the browser during implementation.

## Next.js primitives and placement

| Primitive | Contract | Restraint and interaction |
| --- | --- | --- |
| `SplitHero` | One H1, body copy, primary and optional secondary action, one figure with a caption. Copy precedes figure in the DOM. | Company positioning and the next step stay visually dominant. Use one enquiry artifact on the homepage. A centered heading and compact pill nav can carry over from the current hero. |
| `DataRow` | Label, value, optional unit and source or state. Use definition lists for record fields and a real table for repeated records. Right-align comparable numbers. | Plain rows by default. Use an actual link or button to reveal a source. Place provenance beside its value on mobile. |
| `StatusTag` | Text plus optional icon for confirmed, review, error or neutral. Status appearance is separate from action affordance. | Use only if state affects a decision. Surface missing or uncertain data in plain language and distinguish that state from a failed operation. |
| `RouteInspector` | Ordered steps and related record details. Default to an HTML list plus adjacent detail. Use buttons or native disclosures when the reader can change the view. | Product pages earn the detail. Make origin, destination and unresolved fields available to keyboard and touch users. Keep a readable static summary before hydration. |
| `MetricCallout` | Value, unit, scope and source or period. | Reserve oversized numerals for verified data with useful context. Skip the primitive when those inputs are missing. |
| `EvidenceFrame` | Figure, actual product media or clearly marked synthetic walkthrough, descriptive caption and optional explicit expand action. | Keep framing quiet. Export actual product captures at useful scale. A sample enquiry uses invented identifiers and no customer or carrier data. |
| `SiteNav` | Home mark, QuoteMatiq, Company, Contact and demo action. Active state and keyboard focus are visible. | Preserve the centered capsule where it fits. Use a compact disclosure on mobile with Escape handling and focus return. |

The company and contact pages should be mostly type, links and whitespace. Demo and legal pages prioritize form labels, validation, confirmations and legibility. QuoteMatiq is where a visitor can inspect the origin of a field or step through a sample enquiry. Each interaction should answer a specific question about the work.

### Implementation boundary after direction selection

The project uses the Next.js App Router and Tailwind CSS. Place the selected palette and shared role tokens in one CSS layer and expose those same properties to Tailwind utilities as needed. Load selected fonts in `app/layout.tsx`. Keep layout, records and evidence as Server Components by default. Use narrow Client Components for disclosure and stateful controls. Keep component names and markup direction-neutral so one identity never requires a parallel set of page components. Preserve approved copy in `content/marketing.json`. The existing animated hero remains part of the current site until a direction is approved. All three proposed identities use their own restrained motion rules.

## Patterns forbidden across the app

- Purple or blue AI gradients, gradient text, glass panels, bloom effects, blurred blobs, glossy 3D spheres, neural-network wallpaper and starfield particles. Existing brand artwork may retain its own colors.
- Equal three-column feature grids with interchangeable icon, heading and paragraph cards. Use an editorial sequence, a ruled comparison or a single artifact with annotation.
- Fake dashboards, decorative bar charts, fabricated confidence scores, mysterious metrics and animated counters with no source. Visuals may show a real product capture or an explicitly identified example.
- Decorative tactical details such as scan lines, ornamental crosshairs, random coordinates and decorative serial numbers. A rule, mark or label earns its place by clarifying a relationship, state or field.
- Identical rounded containers around every section, stacked boxes inside boxes, pill-shaped headings and status chips that masquerade as controls.
- Invented screenshots, generic container-port stock montages and synthetic customer logos. Choose an actual workflow artifact or a commissioned image with a specific editorial purpose.
- Scroll hijacking, infinite hero loops, hidden hover-only evidence, and moving content that a reader must chase to understand. Use user-controlled disclosure and visible reading order.
- Display serif for form controls or mono for body paragraphs, low-contrast metadata, unlabeled state color and technical filler such as “AI at work” badges.

## Approval

Choose A, B or C before implementation. **A is the recommendation.** Its interrupted rule and source annotation give the brand a visual device tied to the freight work QuoteMatiq is built around.
