# Matiq Labs — Website Revamp V2

**Product, brand, copy, design & engineering specification**  
**Version:** 1.0 · 27 November 2026  
**Audience:** Codex / implementing engineer and Matiq Labs founders  
**Domain:** matiqlabs.com  
**Status:** Approved strategic direction; proposed implementation specification

> Build a focused, design-led website for a vertical AI product company. The site should feel like a serious software company with a real product, a sharp industry thesis and a distinct point of view. It must not feel like an AI agency, a generic SaaS template, a pitch deck converted into a website, or a collection of generated components.

## 00 — Instructions to Codex

Treat this file as the source of truth for the marketing-site redesign. The founders approved the company positioning in section 01. The specific visual tokens, layouts and copy below are proposed design decisions to implement unless existing brand assets or verified product behavior require an adjustment.

1. Inspect the existing repository first: framework, routing, deployment, assets, CSS/theme, forms, integrations, SEO, analytics, existing links and tests. Report the inventory and planned changes. Preserve the working stack and deployment configuration unless there is a concrete reason to change them.
2. Implement the actual site, not a mockup. Keep marketing changes isolated from the QuoteMatiq application, authentication, customer data, and production services. Work on a feature branch; do not deploy or overwrite production without owner approval.
3. Use this document's approved wording and public-copy sections. Founder-editable content must be centralized. Text marked **internal**, **conditional**, or **owner input** is not public copy. Do not expose placeholders in production.
4. Audit existing assets and the actual QuoteMatiq product before promising features. Prefer genuine screenshots and recorded demos. Where unavailable, build a clearly labelled illustrative diagram using synthetic freight data, not a fabricated screenshot. The finished launch must contain authentic product evidence.
5. Build the shared design system, global shell, homepage, product page, company page and conversion flow; then handle legal pages, redirects, SEO, accessibility and QA. Reuse components and tokens, but vary editorial compositions rather than repeating card grids.
6. Do not add dependencies, analytics vendors, paid services, third-party booking tools or database infrastructure merely for visual effect. Document necessary configuration and avoid hard-coded secrets. Do not perform unrelated application refactors.
7. Deliver working code, a concise implementation summary, screenshots at desktop and mobile widths, test/build results, owner-input list, route/redirect mapping, and deployment/rollback instructions. Explicitly flag unsupported product claims, missing assets and incomplete forms.

**Definition of done:** a customer can understand what Matiq Labs is, what QuoteMatiq does, see authentic evidence, identify the people building it and request a demo through a reliable flow. A startup reviewer can identify a genuine product company and business model without guessing. No fake traction, features or credentials.

---

## 01 — Strategic positioning (approved direction)

| Dimension | Positioning |
|---|---|
| Company | Matiq Labs |
| Company headline | Building the intelligence layer for global logistics. |
| Category | Vertical AI |
| Business model | B2B SaaS |
| Technology direction | Agentic AI |
| Vertical | Logistics and freight forwarding |
| Flagship and only active product | QuoteMatiq |
| Product category | AI-native freight pricing and quotation platform |
| Initial buyers | Freight forwarders, freight brokers and pricing leaders |
| Initial users | Freight pricing and quotation teams |
| Current stage | Bootstrapped, working MVP and early customer validation |
| Founded | May 2026; business began 14 May 2026 (not an incorporation date) |
| Location | Chennai, India; building for a global market |

### Message hierarchy

- **Company vision:** Building the intelligence layer for global logistics.
- **Company description:** We build AI-native software that combines domain intelligence, operational data and agentic workflows for the logistics and freight forwarding industry.
- **Product descriptor:** The AI-native freight pricing and quotation platform.
- **Product promise:** From freight enquiry to quote, with the context your pricing team needs.
- **Commercial model:** Recurring B2B software subscriptions, with potential usage-based tiers and assisted onboarding. Pricing is not finalized for public release.

The intelligence-layer phrase is an ambition, not a claim that we already power the entire logistics industry. QuoteMatiq is the narrow commercial entry point. Agentic AI describes the technology direction; claims of autonomous execution must be verified against the actual build. Do not imply the system sends quotes or sets rates independently unless implemented and approved.

### Internal investment thesis

Freight pricing is a recurring workflow with unstructured inputs, fragmented rate information and domain-specific decisions. A reusable software product can organize inputs, retrieve relevant knowledge and support pricing work across customers. Over time, deeper domain models, permissioned historical data, integrations and reliable agentic workflows may improve retention and differentiation. This is a thesis to prove through customer adoption, not an existing moat to advertise. Sell software, not hours of custom engineering. Do not use RaaS unless customers actually pay for measurable delivered outcomes.

### Voice and editorial rules

- Precise, restrained, technically literate, ambitious without hype. Write in natural English (use “enquiry” consistently in marketing copy). Prefer freight-specific nouns: RFQ, rates, pricing desk, carrier, origin, destination, shipment details. Define RFQ as request for quotation on first use.
- Use one clear idea per headline; favor sentence case, short paragraphs and specific verbs. Explain the product before making a grand claim. Avoid filler like “unlock seamless efficiency,” “revolutionize,” “supercharge,” “AI-powered future,” and adjective stacks.
- Do not position Matiq Labs as an agency, consultancy, development shop or generic automation provider. Automation is a product capability, not the service sold. Avoid “custom solutions,” “workflow discovery,” “deployment and handover,” “tell us your process and we'll build it.”
- No fake client logos, testimonials, waitlist counters, revenue, percentages, quotes processed, uptime promises, certifications, investor logos or cloud partnership marks. Only publish measured outcomes with consent, timeframe and methodology.
- CargoMatiq is paused. Remove it from the active product portfolio, navigation, footer, metadata, sitemap and homepage. Do not delete its private code or customer records.

## 02 — Current site audit and route architecture

Observed public homepage on 27 November 2026: a general business-operations headline, consulting-oriented workflow/process sections, discovery-call language and a footer identifying the company as an automation provider. The footer promotes CargoMatiq; its separate public page remains accessible. The proposed `/quotematiq` page could not be inspected through the public retrieval tool, so the repository must establish whether it already exists. No live code or private application was inspected in preparing this document.

| Route | Purpose | Priority |
|---|---|---|
| `/` | Company vision, product evidence, customer funnel | P0 |
| `/quotematiq` | Complete product marketing page | P0 |
| `/about` | Mission, story and real founder identities | P0 |
| `/demo` | Demo request, qualification and confirmation | P0 |
| `/contact` | Direct business and product enquiries | P0 |
| `/privacy` | Actual marketing-site data practices | P0 before form launch |
| `/terms` | Accurate website terms; not invented SaaS contract | P0 before launch if required |
| `/404` or framework equivalent | Clear error with recovery links | P0 |

Keep the homepage as the company website and `/quotematiq` as the public product landing page. Do not point marketing routes to an unverified app URL; sign-in is optional only after the actual app URL and access policy are confirmed. No empty blog, careers, pricing or solutions pages. Avoid subdomains unless the existing deployment requires them.

**Global navigation:** Matiq Labs logo (Home) · QuoteMatiq · Company · Contact · Request a demo. Desktop sticky nav, mobile accessible menu. Product routes highlight QuoteMatiq; Company points to `/about`. No Services or generic Solutions navigation.

**Legacy:** inspect actual `/services`, anchors and old contact paths before removal. Map obsolete service links to a relevant product or company destination only where appropriate. Retire `/cargomatiq` with a 410 or a short neutral archived-product page (noindex, no promotion); use a 301 only if the replacement truly matches user intent. Preserve inbound traffic where relevant and remove retired routes from sitemap. Preserve the real app's access and legacy client links separately.

## 03 — Visual direction: industrial intelligence

### Art direction

A synthesis of precise enterprise software, editorial typography and logistics-native information design. Think restrained product craft: confident typography, strong alignment, a mostly light canvas, near-black ink, high-quality interface evidence, and one memorable technical visual. Avoid default gradient-heavy AI branding.

The signature motif is **the freight signal**: a fine, orthogonal path carrying a real-world freight enquiry through document understanding and structured freight context to a pricing workspace. It should resemble an operational data flow, not a network of glowing neurons. Use this motif in the homepage hero, the product workflow and a small footer accent, with different scales rather than repeating identical blocks. The company should look intelligent because the visuals explain what its software understands.

### Proposed palette

Inspect the current Matiq Labs and QuoteMatiq vector logos first. Preserve recognizable marks and adapt the accent if the existing logo has an established brand color. Default candidate palette if compatible:

| Token | Hex | Use |
|---|---|---|
| `--canvas` | `#F8F9F7` | Editorial off-white backgrounds |
| `--surface` | `#FFFFFF` | UI panels, form backgrounds |
| `--ink` | `#111820` | Headings, primary text |
| `--muted` | `#52606C` | Body supporting text |
| `--line` | `#DCE2E4` | Fine panel borders and dividers |
| `--navy` | `#101B27` | Hero diagram and dark product section |
| `--accent` | `#16796F` | Links, primary CTA and selected signals |
| `--signal` | `#8DE7C4` | Active nodes on dark surfaces only |
| `--on-dark` | `#F2F6F7` | Primary text on navy |
| `--on-dark-muted` | `#B6C3CC` | Supporting dark text |
| `--error` | `#B42318` | Actual validation errors |

Use one accent family; mint is not a universal background. Check WCAG contrast for all text/button/focus pairs; adjust tokens if required. Default light theme with a few deliberate dark sections; no light/dark switch in V2 unless it already works and is required. No rainbow gradients, glassmorphism, floating orbs, excessive blur or gradient text. Use an unobtrusive thin grid only within diagrams, never as a full-site decorative background.

### Type system

- Prefer **Geist** or **Inter** as a single sans family (self-host licensed WOFF2, local assets, system fallback). Use an available compatible monospaced face for data labels, not paragraphs. Do not fetch fonts from unnecessary third-party endpoints.
- Desktop H1 `clamp(2.75rem, 5.1vw, 5rem)`, weight 550–650, line-height 1.00–1.08, letter-spacing -0.045em. Product hero H1 max 4.5rem. Mobile H1 40–46px; allow natural wrapping. H2 32–48px, line-height 1.12. H3 20–25px. Body 16–18px, line-height 1.55–1.7. Labels 12–13px, moderate tracking. No paragraph smaller than 14px for substantive text.
- Large headlines may wrap to 2–3 intentional lines, but don't force awkward line breaks at narrow widths. Text column max 62–68 characters. Avoid centered body paragraphs spanning the entire screen.

### Layout and component tokens

| Property | Specification |
|---|---|
| Max main content | 1240px, centered |
| Desktop columns | 12 columns, 24px gutter |
| Outer padding | 64px wide desktop / 40px tablet / 20–24px mobile |
| Sections | 104–128px vertical desktop, 72–88px tablet, 56–72px mobile |
| Spacing scale | 4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128px |
| Breakpoints | 640, 768, 1024, 1280px; align to existing stack |
| Header | ~72px desktop, ~64px mobile |
| Buttons | 46–50px tall; radius 8px; clear hover/focus/disabled states |
| Panels | 12–16px radii; 1px border; minimal shadow |
| Images | Natural app aspect ratio; no stretching, no tiny illegible screenshots |
| Iconography | One consistent 20–24px stroke family or custom SVG; not emoji |

Use whitespace, alternating alignment and section boundaries to create rhythm. At most one bento-like composition, if genuinely useful. Avoid a wall of identical rounded feature cards, giant meaningless numbers or rows of pills. Product screens are the heroes, not abstract illustrations. Design for 1440, 1024, 768, 390 and 320px without overflow.

### Motion and behavior

- A single hero signal path may animate from input to structured output over 2–3 seconds. Use CSS/SVG stroke/dash animation with restrained motion, not particle clouds. Show all information at rest; static fallback must tell the same story.
- Section entry: optional 8–12px translate and opacity, 180–300ms; content visible without JS. No scroll hijacking, parallax, giant splash screens, custom cursors, autoplay audio or endless floating panels. Avoid animation libraries unless already present and necessary.
- Tabs and nav transitions 150–200ms. Reduced-motion preference disables nonessential animation. All interactions keyboard operable and accessible. Demo video is click-to-play with captions or transcript.

## 04 — Homepage `/` (public copy and layout)

Objective: in the first viewport visitors should recognize a logistics-focused AI product company, see its flagship product, and have an obvious next step. Aim for 5–6 editorial sections, not an endless landing page.

### H01 — Global navigation

Logo left; compact navigation right; primary CTA **Request a demo**. No announcement banner unless it communicates an actual launch. White/off-white header with fine bottom border; sticky after scroll, no distracting transparency. Mobile: logo, demo CTA if space allows, menu button.

### H02 — Hero (first viewport)

**Eyebrow:** VERTICAL AI FOR LOGISTICS

**H1:** Building the intelligence layer for global logistics.

**Body:** We build AI-native software that combines domain intelligence, operational data and agentic workflows for the logistics and freight forwarding industry.

**Primary CTA:** Explore QuoteMatiq → `/quotematiq`  
**Secondary CTA:** Request a demo → `/demo`

**Supporting line:** Our first product: QuoteMatiq, built for freight pricing teams.

**Layout:** 6/6 or 6.5/5.5 desktop columns; hero copy left, bespoke freight-signal graphic right. Headline width around 640px, text block 480px. Hero content starts ~80px below nav. At mobile, copy first, CTAs then graphic. Do not make users scroll to learn the company category.

**Signature graphic specification:** dark navy panel, ~560×430 desktop, with a tiny monospace header `FREIGHT INTELLIGENCE / ILLUSTRATIVE WORKFLOW`. Three stages arranged vertically or left-to-right with a visible signal path. Stage 1 compact email excerpt; stage 2 structured data; stage 3 pricing desk review. Show field provenance/uncertainty in a subtle way. Use semantic HTML for text and SVG only for lines. All synthetic example data below is illustrative, not a customer transaction or a real carrier rate:

```
Incoming freight enquiry
Subject: RFQ — Chicago, IL to Dallas, TX
Pickup: Chicago, IL  |  Delivery: Dallas, TX
Equipment: 53' dry van  |  Commodity: general cargo
Pickup date: not provided

Structured freight context
Origin       Chicago, IL
Destination  Dallas, TX
Equipment    53' dry van
Pickup date  Needs confirmation

Pricing workspace
Enquiry prepared for review
Next step: confirm pickup date
```

No live-looking fake quote rate, fake AI confidence percentage or simulated agent success claims. Label the panel **Illustrative workflow** visibly. Provide accessible static text. If authentic product UI is available, use it in the later product section instead of trying to recreate it here. This graphic is a designed explanation, not the application.

### H03 — Industry thesis

**Eyebrow:** THE OPPORTUNITY

**H2:** Freight runs on information. Too much of it is scattered.

**Body:** Behind every freight quotation are customer enquiries, shipment details, rate sources and commercial decisions. When that information lives across inboxes, documents and spreadsheets, pricing teams spend time assembling context before they can price the freight.

**Supporting statement:** We believe AI-native software should understand the context of the work, not just digitise the steps.

**Layout:** an editorial two-column section with headline occupying 5 columns, body and a small three-part diagram occupying 7. Diagram labels: `Enquiries` / `Freight data` / `Pricing decisions`, linked by fine rules. No statistics or sweeping industry claims without evidence. Avoid stock photos.

### H04 — Flagship product reveal (primary proof)

**Eyebrow:** OUR PRODUCT / 01

**Product lockup:** QuoteMatiq (use existing approved wordmark; if the Q mark doubles as the first letter, do not repeat Q in the text).

**H2:** The AI-native freight pricing and quotation platform.

**Body:** QuoteMatiq is an intelligent workspace for freight pricing teams. It brings customer enquiries, freight information and quotation workflows together, so teams can spend less time finding information and more time making pricing decisions.

**CTA:** Explore QuoteMatiq → `/quotematiq`

**Secondary CTA:** Request a demo → `/demo`

**Layout:** full-width dark section with split title/text above an authentic product screenshot at natural resolution. Place screenshot inside a restrained browser frame, not multiple floating mockup cards. Use a visible caption identifying the product view. Provide click-to-enlarge only if useful, with keyboard focus management. The product UI should be large enough to read at desktop and crop to one useful focal view on mobile. No fake screenshots. If evidence isn't ready, keep this section out of the release until supplied, rather than publishing a placeholder.

### H05 — Product philosophy

**H2:** Built around freight. Not adapted to it.

Use three editorial rows with a short principle on the left and explanation on the right, separated by hairlines. No generic icon grid.

| Heading | Public copy |
|---|---|
| Vertical by design | Freight pricing has its own language, data and decision-making patterns. We build around those realities from the start. |
| Intelligence in the workflow | AI should make freight information more useful at the point where a decision is made. |
| Human expertise at the centre | We design our products to support the judgement of freight professionals, with people retaining control over important commercial decisions. |

These are design principles rather than claims of specific controls already shipped.

### H06 — Company / founder proof

**Eyebrow:** THE COMPANY

**H2:** Building for the businesses that move the world.

**Body:** Founded in Chennai in May 2026, Matiq Labs is a product company focused on the future of freight and logistics software. We are building QuoteMatiq through conversations with freight professionals and a practical understanding of pricing workflows.

**CTA:** Meet the team → `/about`

Optional small genuine team photograph (with consent); no generic office stock photos or AI portraits. If founders prefer no photo, use concise editorial text and a link to verified profiles. Do not invent team size.

### H07 — Final conversion and footer

**H2:** See QuoteMatiq in your pricing workflow.

**Body:** If your team handles freight enquiries and prepares customer quotations, we'd like to show you what we're building.

**Primary CTA:** Request a demo  
**Secondary link:** info@matiqlabs.com

The footer has logo, `Vertical AI software for logistics and freight forwarding.`, Product: QuoteMatiq; Company: About, Contact; Legal: Privacy, Terms; verified social links only. `© {current year} Matiq Labs.` Do not claim Private Limited status or publish unverified government registration information.

## 05 — Product page `/quotematiq` (public copy and layout)

Objective: explain precisely what the software is, how it fits into the pricing desk and why it is worth evaluating. The site is not a substitute for a product demo. All capability copy below must pass the status gate in section 08.

### P01 — Hero

**Eyebrow:** QUOTEMATIQ / FREIGHT PRICING INTELLIGENCE

**H1:** From freight enquiry to quote. Intelligently.

**Body:** An AI-native workspace for freight forwarders and brokers to manage customer enquiries, understand freight information and prepare quotations with the context their pricing teams need.

**Primary CTA:** Request a demo  
**Secondary CTA:** See how it works → `#workflow`

Optional plain-text status `Currently onboarding early customers` only if founders confirm. Otherwise omit; don't imply general availability or a paid customer base. Place authentic product screenshot prominently, with a brief caption. Screenshot should be a real example of the current product, not an imagined future view.

### P02 — Problem framing

**H2:** The work behind every quote.

**Body:** A freight enquiry is rarely just a set of fields. Relevant shipment details can be spread across email threads and attachments. Rate information may sit in separate files or systems, and missing details often require clarification. The pricing desk needs to make sense of it all before it can respond.

**Visual:** a restrained comparison, not a claim of verified time savings. Left: scattered email, attachment and rate document (illustrative); right: one coherent enquiry context. Label both and show an example missing field. On mobile stack left then right.

### P03 — Product workflow `#workflow`

**H2:** A clearer path from enquiry to quotation.

**Intro:** QuoteMatiq is designed around the everyday work of freight pricing teams.

Implement a four-step vertical editorial sequence on mobile and optionally a desktop split view with an interactive tabbed preview. Use only real screenshots for the corresponding step, or synthetic diagrams explicitly labelled illustrative. No fake functional demo. Conditional steps must be marked as in development or omitted until verified.

| Step | Heading | Copy (verify status before publishing) |
|---|---|---|
| 01 | Bring enquiries into context | Bring freight requests and relevant email information into a structured workspace. |
| 02 | Understand the shipment | Extract freight details from supported emails and documents and identify information that may need clarification. |
| 03 | Work with pricing information | Bring relevant historical freight information into the pricing workflow, where available. |
| 04 | Prepare the quotation | Bring the details together so your pricing team can review the information and prepare its response. |

If quotation creation is not implemented, replace step 04 with `Ready for pricing review` and the sentence `Organise the enquiry for the pricing team to take the next step.` If no rate retrieval exists, remove step 03 as a current feature and instead place it in a short roadmap sentence explicitly labelled `In development`. Do not use “automatically sends quotes,” “real-time rates,” “integrates with every carrier,” or “optimal price” unless proven.

### P04 — Capabilities (product proof)

**H2:** Intelligence where freight pricing happens.

Use 3–4 asymmetric feature sections, each with one real screen and a short paragraph. Avoid a six-card generic feature grid. Suggested sequence, conditional on actual product behavior:

| Capability | Copy |
|---|---|
| Enquiry workspace | Keep relevant freight enquiries and their context together, so pricing work is easier to navigate. |
| Email and document understanding | Extract the shipment information your team needs from supported emails and attachments. |
| Historical freight context | Retrieve relevant past information to support pricing decisions, where connected sources are available. |
| Review and clarification | Surface incomplete or uncertain information for the pricing team to check before acting. |

Capture UI at consistent scale and theme, with realistic synthetic/sample data. Keep one feature narrative per view. Use actual product terminology, not invented menu labels. If review/clarification is not shipped, omit that feature and mention the design principle elsewhere. Do not list connector logos, air/ocean capabilities, approval controls or security features without confirmation.

### P05 — Who it's for

**H2:** Built for the freight pricing desk.

**Body:** QuoteMatiq is being built for freight forwarders and brokers whose pricing work involves customer enquiries, rate information and recurring quotation decisions.

**Three audiences (plain editorial labels):** Freight forwarders · Freight brokers · Pricing and commercial teams.

**Internal:** inland road freight is the initial customer-discovery focus; ocean freight is being explored. Do not imply mature air, ocean, inland and multimodal coverage. Public copy can say `We're currently validating the product with freight industry teams.` Do not publish unsupported geographic coverage or integration lists.

### P06 — Business model and onboarding

**H2:** Software built for ongoing pricing work.

**Body:** QuoteMatiq is being developed as a B2B subscription software product. We work with early teams to understand their quotation workflow and evaluate product fit.

**Three steps:** 01 Request a demo · 02 Explore the product with our team · 03 Discuss onboarding and commercial terms.

No public pricing until approved. Do not describe this as bespoke software development. Assisted product setup is a SaaS onboarding process, not an agency sales offering.

### P07 — FAQ (accessible native disclosure / details elements)

**What is QuoteMatiq?** QuoteMatiq is an AI-native freight pricing and quotation workspace being developed for freight forwarders and brokers.

**Who is it designed for?** Pricing and commercial teams that manage freight enquiries, work with shipment information and prepare quotations for customers.

**Does QuoteMatiq replace our pricing team?** No. Our product direction is to help freight professionals work with relevant information and retain control of commercial decisions.

**Can I use QuoteMatiq with my existing systems?** Contact us to discuss the systems and data sources you use. We'll explain the integrations and workflows supported by the current product.

**How is QuoteMatiq priced?** QuoteMatiq is being developed as subscription software. Contact us for current availability and commercial details.

**How can I see it?** Request a demo and tell us a little about your freight pricing workflow.

No unsupported data privacy answer; add one only after owner verifies how the live product handles customer data. Don't claim universal availability or automatic quoting. Keep FAQ visible text server-rendered.

### P08 — CTA

**H2:** Bring your next freight enquiry into focus.

**Body:** See how QuoteMatiq approaches the pricing workflow and discuss whether it is a fit for your team.

**CTA:** Request a demo → `/demo`

## 06 — Company, demo and contact pages

### `/about` — Company

**Eyebrow:** ABOUT MATIQ LABS

**H1:** Building the intelligence layer for global logistics.

**Intro:** Matiq Labs is a vertical AI software company founded in May 2026 in Chennai, India. We build products for the logistics and freight forwarding industry, starting with freight pricing and quotation management.

**H2: Why we started**

Behind the movement of freight is a series of information-intensive decisions. Customer requests need to be understood, shipment details clarified, rates reviewed and quotations prepared. The software supporting those decisions should understand the domain as well as the workflow.

We started Matiq Labs to build software around that idea. Our focus is on a reusable product that can support freight businesses as they grow, rather than building a separate system for every customer.

**H2: What we're building**

Our first product, QuoteMatiq, is an AI-native freight pricing and quotation platform. We're developing it alongside industry conversations and early customer feedback, with the aim of making freight information more useful to the teams making pricing decisions.

**H2: Meet the founders**

**Owner input — required before launch:** Full names, accurate roles, concise bios (45–75 words each), genuine portraits if desired, verified LinkedIn or personal profile links. The founders should write or substantially edit their own biographies and the founding story in their own voice. Do not invent titles, credentials, industry experience, team size, founder equity, or a registered legal entity. A consistent founder profile may say “Co-founder” if the founders confirm that representation, irrespective of unfinalized equity; avoid implying a specific legal partnership or company status. Avoid generic claims about being a passionate team of experts.

**H2: Our direction**

We believe that the next generation of logistics software will combine industry-specific data, intelligent reasoning and workflows that help people take action. Our ambition is to build that intelligence layer, one well-understood problem at a time.

**Closing CTA:** Explore QuoteMatiq · Contact us.

Layout: generous editorial typography, an authentic team section, optional understated photograph of the real workspace. No decorative timeline of invented milestones. A founder narrative should stand on its own if no photographs are available.

### `/demo` — Primary conversion page

**Eyebrow:** QUOTEMATIQ DEMO

**H1:** See QuoteMatiq in action.

**Body:** Tell us a little about your freight pricing team. We'll get in touch to arrange a product walkthrough and discuss whether QuoteMatiq is a fit for your workflow.

**Form:**

| Field | Input | Validation |
|---|---|---|
| Full name | Text | Required; trim; 2–100 characters |
| Work email | Email | Required; valid email syntax; no arbitrary rejection of small businesses using personal domains |
| Company | Text | Required; 2–150 characters |
| Role | Select or text | Optional; Owner/founder, Pricing, Operations, Commercial/sales, Other |
| Freight mode | Multi-select or select | Optional; Road/inland, Ocean, Air, Multiple, Other |
| Monthly quotation volume | Select | Optional; Under 100, 100–500, 501–2,000, Over 2,000, Not sure |
| Anything we should know? | Textarea | Optional; max 1,500 characters |

Do not request an attachment, email credentials, freight customer records, rate cards, payment data or other commercially sensitive information through the public form. Add helper text: `Please do not include confidential shipment, customer or rate information.`

**Privacy notice:** `We'll use your details to respond to your demo request. See our Privacy Policy.` Link to `/privacy`. If the owner needs separate marketing consent, use an optional unchecked checkbox; do not bundle promotional subscriptions into the demo request.

**Button:** Request a demo

**Submitting:** Sending request…

**Success:** Thanks for your interest in QuoteMatiq. We've received your request and will contact you at the email address provided.

Only display success after a server acknowledgement of successful persistence or delivery. If submission fails, preserve user inputs and show `We couldn't send your request. Please try again or email info@matiqlabs.com.` No fake success state. No unverified SLA or promise of an instant appointment. If the existing booking flow is reliable and genuinely configured, offer it as a secondary next step after confirmation; never assume availability.

**Layout:** two columns, compact explanatory content left and form right; mobile single column. Native labels, field descriptions, inline errors and a live region for form status. Keep visible a direct email fallback. The form must be tested end-to-end before enabling on production.

### `/contact`

**H1:** Let's talk freight software.

**Body:** For product enquiries, partnerships and other questions about Matiq Labs, reach us at the address below.

**Contact:** info@matiqlabs.com (functional mailto link).  
**Location:** Chennai, India.  
**Product walkthrough:** Request a QuoteMatiq demo → `/demo`.

Optional founder or sales contacts only with permission. No invented office address, phone number, hours or map. This page is intentionally small. Do not duplicate the full demo form.

### `/privacy` and `/terms` — real legal and operational facts

These pages require owner input and review. Do not auto-generate a comprehensive privacy policy or SaaS terms from guesses. Preserve accurate existing policies if present and update them to match the new website. For the marketing privacy notice, confirm the actual operator/legal name and address where necessary, data collected, purpose, processor/provider list (forms, hosting, analytics, booking if any), retention, disclosure, cross-border processing where applicable, rights/contact and effective date. Distinguish marketing website data practices from QuoteMatiq customer data practices and contractual data processing. Do not make unverified claims about GDPR, DPDP compliance, encryption, data residency, training on customer data, deletion periods, or SOC 2. Terms should reflect the real operator, acceptable site use, IP and disclaimers; paid SaaS customer contracts are separate. Owner/legal review is a release gate for legal text, not a Codex creative-writing task. If privacy details or form backend are unconfirmed, keep the form disabled in staging and use a direct email contact in production only after owner confirms the applicable notice. Do not publish placeholder pages.

### 404

**H1:** This page couldn't be found.

**Body:** The page may have moved. You can learn about Matiq Labs or explore QuoteMatiq below.

**Links:** Go to homepage · Explore QuoteMatiq. Use the correct HTTP status; no soft-404 redirect.

## 07 — Asset and component implementation

### Asset inventory and production checklist

| Asset | Source / instruction |
|---|---|
| Matiq Labs mark | Reuse real brand vector or approved raster; verify legibility at nav size |
| QuoteMatiq mark | Use approved Q-mark + `uotematiq` lockup if that version exists; do not redraw or duplicate letter Q |
| Favicon | Use actual Matiq Labs mark on company domain; generate standard 16/32px PNG + SVG if available + 180px apple-touch-icon; keep app favicon separate |
| Hero signal visual | Hand-authored HTML/SVG based on H02, not a generated illustration |
| Product screenshot 01 | Genuine main enquiry workspace/dashboard, with synthetic or authorized redacted sample data |
| Product screenshot 02 | Genuine email/document detail and extracted shipment fields, if shipped |
| Product screenshot 03 | Genuine history/pricing/review view, if shipped; do not fabricate |
| Demo video | Existing real product recording; remove confidential data, redact addresses/names as needed; captions/transcript, poster image, click-to-play |
| Founders | Authentic photos optional, approved bios and links required |
| Open Graph images | Typographic, branded 1200×630 assets for Home and QuoteMatiq; use approved product image or wordmark, no stock AI artwork |

No customer names, email addresses, proprietary rates, personal information, IDs, credentials or private attachments in public assets or bundled metadata. Prefer a seeded synthetic demo account; otherwise redact carefully. Maintain an asset inventory with provenance and rights. Do not download arbitrary copyrighted stock imagery. Optimize images to WebP/AVIF with correct aspect ratios, responsive sizes and fallbacks. Retain source files privately as appropriate. Do not allow screenshots to contain unreadable text at mobile; use a targeted crop with an optional zoom view.

### Reusable components (names illustrative; adapt to current stack)

| Component | Responsibilities |
|---|---|
| `SiteHeader` / `MobileNav` | Shared links, CTA, active state, accessible menu |
| `SiteFooter` | Shared brand, contact, links, dynamic year |
| `Section` / `Container` | Consistent grid, max width, spacing variants |
| `Button` / `TextLink` | Consistent variants; true anchor vs submit button semantics |
| `FreightSignal` | Responsive custom hero diagram, static accessible fallback |
| `ProductScreenshot` | Responsive image, caption, optional accessible enlargement |
| `WorkflowPreview` | Four-step narrative or keyboard-operable tabs; static mobile layout |
| `FounderProfile` | Actual profile information, optional real image |
| `DemoForm` | Client feedback, server validation, accessible status, submission |
| `FAQ` | Native disclosure or compliant accordion |
| `SEO` / metadata helper | Page title, description, canonical and social assets |

Do not turn every section into a generic configuration-driven component. Reuse primitives; allow art-directed page compositions. Avoid decorative component libraries that force uniform appearance. Use the project's existing icon library if suitable. Prefer CSS for layout and interaction; custom SVG for freight signal. Keep animation and heavy client components below the fold or lazy-loaded if reasonable.

### Repository structure (adapt rather than force)

```
marketing/
  pages or app routes/         # home, quotematiq, about, demo, contact, legal
  components/
    layout/                    # nav, footer, section, container
    product/                   # screenshot, freight signal, workflow
    forms/                     # demo form, validation messages
  content/                     # brand, product, founder, FAQ, SEO data
  styles/                      # tokens, base typography, components
  assets/                      # logos, approved screenshots, demo poster
  server/                      # demo intake integration if needed
  tests/                       # routes, forms, responsive smoke tests
```

This is a logical organization, not a mandate to introduce a monorepo or duplicate the framework. Use static rendering/server rendering for marketing content where supported. If existing site is a client-rendered SPA, ensure crawlable route content and correct metadata via its current capabilities, or recommend a minimal prerender/SSR change with rationale. Keep app and marketing auth boundaries intact.

## 08 — Capability truth gate and owner inputs

Before writing final UI copy, Codex must inspect actual product screens/code or a supplied demo, and produce a simple feature-evidence matrix. This document's knowledge of the product comes from the founders' descriptions, not an independent product audit.

| Candidate claim | Evidence needed | If evidence missing |
|---|---|---|
| Email ingestion | Working supported-mail workflow/demo | Say product direction only; remove detailed feature |
| Attachment extraction / OCR | Real supported-file extraction | Name only supported formats; omit others |
| Historical rate context | Working search/retrieval with relevant sources | Label in development or omit |
| Pricing assistance | Working decision-support feature | Avoid rate recommendation claims |
| Quote generation | Working draft creation/review | Use “prepared for pricing review” |
| Agentic execution | Actual multi-step orchestration; allowed actions and review | Use agentic workflows as company direction, not autonomous feature |
| Data protections | Verified operational implementation and policy | No unsupported claims or certification badges |
| Customer traction | Founder-confirmed status; consent for naming | Say “early customer validation” only |
| Subscription model | Founder agreement and actual commercial terms when available | Say “being developed as subscription software”; no pricing tiers |

**Owner inputs before launch:** founder names/bios and links; actual product screenshots and demo video; confirmed feature list and supported freight modes; existing logo assets; verified website/operator legal status; form delivery and retention policy; actual social and app URLs if any; approved commercial positioning; real customer references only if consented. Do not publish an Udyam number, legal suffix, investor affiliation or partnership until verified and approved.

## 09 — Functional engineering, safety and performance

### Demo intake

Use the existing form provider/backend if it is already reliable and approved. Otherwise propose a minimal server-side endpoint using the current framework, with a documented notification destination `info@matiqlabs.com` and a reliable storage or delivery method. The server must validate fields independently, constrain payload size, sanitize/escape email/template rendering, protect against spam and rate-limit appropriately. Use idempotency or double-submit prevention where practical. Do not insert raw form data into logs, analytics, URLs or client error reports. No keys or provider tokens in frontend code. If cookie-authenticated endpoints are involved, handle CSRF correctly; otherwise apply appropriate origin and abuse controls. Do not collect more data than the form requires. Test delivery, failure, duplicate submission, spam and keyboard interaction. Provide environment variable documentation and staging behavior (test mailbox or disabled submission). Do not select a vendor or incur charges without approval.

### Accessibility

Target WCAG 2.2 AA. Landmarks (`header`, `nav`, `main`, `footer`), skip link, logical headings (one H1), meaningful alt text and captions, visible focus, contrast ≥4.5:1 for normal text and ≥3:1 for large text, distinguish links without relying on color alone. Make targets at least 44px where feasible. Form labels programmatically associated, errors readable and announced, keyboard nav and modal focus trapped/returned correctly. Mobile menu closes on Escape and selection; no inaccessible hidden focus targets. Respect reduced motion and 200% zoom. Diagram must not rely on color or motion alone. Video captions/transcript. Test keyboard-only and at least one screen-reader workflow; automated scans are helpful but not sufficient.

### Performance targets (engineering objectives, not claims)

- LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at the 75th percentile when field data is available; use Lighthouse and DevTools as lab proxies during development, not proof of real field performance.
- Aim for Lighthouse mobile performance ≥90 and accessibility ≥95 on homepage and product page in a representative test configuration. Report actual scores, settings and limitations; no fabricated results.
- Reserve dimensions for images and video. Load hero-critical asset eagerly only when needed, lazy-load below-fold media. No autoplay video, third-party-heavy scripts, large animation bundles or redundant fonts. Keep initial JS small and avoid hydration for static content when the framework permits.
- Aim for first-view images under ~400KB each where legibility permits; do not degrade product screenshots into unreadable text. Use modern responsive encoding and sensible caching. Video loads only after user interaction or appropriate lazy behavior.

### Security and operations

HTTPS with proper redirects, secure headers compatible with current stack, CSP review, no mixed content, secret scanning and dependency checks. Apply `rel=noopener` where needed for new tabs. Avoid leaking internal API addresses or customer data in source maps, screenshots or public error responses. Keep staging noindex and protected if needed; ensure production is indexable. Check contact links, redirects, form health and backups/rollback. Preserve existing analytics only if legitimate and privacy notice covers it; use events with no PII (`product_view`, `demo_cta_click`, `demo_submit_success`, `demo_submit_error`) and route/placement metadata only. No analytics installation by default if none exists. Obtain required consent before nonessential tracking.

## 10 — SEO, discoverability and brand consistency

| Route | Page title | Meta description |
|---|---|---|
| `/` | Matiq Labs — Vertical AI for Logistics & Freight Forwarding | Matiq Labs builds AI-native software for logistics and freight forwarding. Explore QuoteMatiq, our freight pricing and quotation platform. |
| `/quotematiq` | QuoteMatiq — AI Freight Pricing & Quotation Software | Meet QuoteMatiq, an AI-native workspace for freight forwarders and brokers to manage enquiries and support pricing and quotation workflows. |
| `/about` | About Matiq Labs — Building Vertical AI for Logistics | Learn why Matiq Labs is building AI-native software for the logistics and freight forwarding industry, starting with QuoteMatiq. |
| `/demo` | Request a QuoteMatiq Demo — Matiq Labs | See QuoteMatiq in action and discuss how it could fit your freight pricing team's workflow. |
| `/contact` | Contact Matiq Labs | Contact Matiq Labs for QuoteMatiq product enquiries, partnerships and other questions. |

Use truthful descriptions, a single absolute canonical per page, correct status codes, descriptive OG/Twitter tags and meaningful link text. Build sitemap for live indexable routes and robots.txt that does not accidentally block the public site. Use `Organization` JSON-LD with name, URL, approved logo, founder/profile links only if verified; use `SoftwareApplication` or `WebApplication` for QuoteMatiq if its actual availability and description support it. Do not invent ratings, offers, pricing or reviews in structured data. Do not label the operator as a private limited company unless incorporated. If the app is separate and private, it should not be indexed or exposed through sitemap. Validate all metadata in rendered HTML.

**Company one-liner (approved positioning):** Matiq Labs builds AI-native software that combines domain intelligence, operational data and agentic workflows for the logistics and freight forwarding industry.

**LinkedIn tagline:** Vertical AI for global logistics. Creators of QuoteMatiq.

**Social bio:** Building the intelligence layer for global logistics, starting with AI-native freight pricing and quotation software.

Use `Matiq Labs` for company prose, `matiqlabs.com` for the domain, and `QuoteMatiq` for the product. Use consistent casing across copy, metadata, emails and visual assets. Do not call the business Matiq Labs Private Limited before incorporation.

## 11 — Google Cloud application readiness (internal only)

The public website should be built for customers and truthful product communication, not to game an application. Google explicitly describes its Start tier as targeting recent startups with a working MVP, clear business model and plans to seek venture funding soon. Its FAQ excludes consultancies and agencies and asks for an accessible website describing the business, team and products. It also warns that a high volume of AI-generated website content may lead to rejection. Matching domain email and cloud billing administration are relevant requirements. See the source below for current terms; acceptance remains discretionary.

**Website evidence:** company identity in hero, single product page, real MVP screenshots/demo, genuine founder details, clear SaaS model, industry-specific copy, working demo flow and domain contact. Founders should review and substantially personalize this draft with actual first-hand insights and product specifics. Do not publish generic AI-generated imagery or copied claims.

**Application inputs (not public marketing copy):**

- Founded May 2026; verify exact founding date separately from any legal registration date.
- Bootstrapped; working MVP and early customer validation. Current revenue and customer status must be stated accurately.
- B2B vertical AI SaaS; QuoteMatiq only; recurring software subscriptions planned, usage-based components under consideration.
- Proposed cloud needs: application hosting, async processing, managed or self-managed database, document storage, OCR/AI inference and observability. Evaluate concrete first-party Google Cloud services against the actual stack; do not claim existing GCP deployment or partnership.
- Verify current Udyam status; do not represent it as company incorporation. Use accurate legal/billing identity and matching business domain account.
- Be truthful about venture funding plans. If the founders do not actually plan to seek venture funding soon, the Start tier may not fit even after the redesign. Do not invent fundraising intent. A redesigned site is not an approval guarantee.

**Proposed application summary (founder review required):**

Matiq Labs is a bootstrapped vertical AI software startup founded in May 2026, focused on logistics and freight forwarding. Our flagship product, QuoteMatiq, is an AI-native freight pricing and quotation platform designed to help pricing teams organize customer enquiries, extract relevant freight information and work toward informed quotation decisions. We have developed an MVP and are validating it with freight industry businesses. We are developing a recurring B2B subscription model and plan to use cloud infrastructure to support reliable application hosting, document processing, AI inference and commercial onboarding.

**Reference:** Google for Startups Cloud Program, official FAQ, accessed 27 Nov 2026: https://cloud.google.com/startup — eligibility and application requirements can change; recheck before submitting. Current website audit: https://matiqlabs.com/ and https://matiqlabs.com/cargomatiq, accessed 27 Nov 2026. No external design template is required; this is an original proposed visual direction.

## 12 — Implementation phases and release acceptance

| Phase | Deliverable | Gate |
|---|---|---|
| 0. Audit | Repository inventory, routes, assets, verified features, baseline screenshots | Confirm scope and unknowns; do not touch production |
| 1. Foundation | Tokens, typography, layout, navigation, footer, shared components | Verify desktop/mobile shell and brand assets |
| 2. Core pages | Home + QuoteMatiq with exact copy, signature diagram and authentic visuals | Product evidence matrix complete; all claims supported |
| 3. Company and conversion | About, contact, demo, legal pages, functional form | Real founder details, delivery test, legal/owner review |
| 4. Migration and quality | SEO, redirect mapping, assets, accessibility, responsive QA, performance | Tests and build pass; report actual results |
| 5. Release | Staging preview, owner sign-off, deployment and rollback notes | Explicit approval before production deployment |

### Visual acceptance checklist

- [ ] Above the fold, users can identify vertical AI, logistics and QuoteMatiq without scrolling.
- [ ] The hero has a deliberate signature visual explaining freight-specific intelligence; no generic AI particles or abstract gradient stock design.
- [ ] Home and product pages have clearly different editorial compositions; they are not identical stacks of components.
- [ ] The real product is visually prominent; all screenshots and demo materials are authorized and redacted or synthetic-data examples.
- [ ] Brand marks, spacing, colors and typography are consistent; mobile layouts are intentional rather than compressed desktop views.
- [ ] No agency wording, stale CargoMatiq promotion, mock dashboard presented as real, fake logos or placeholder content.

### Functional and technical acceptance checklist

- [ ] All routes and navigation work; links and CTAs use real paths; correct 404 and redirects.
- [ ] Demo form works end-to-end with actual delivery/persistence and honest success/failure states.
- [ ] Founder information, legal text and product claims approved by owners.
- [ ] Test desktop at 1440/1280/1024px, tablet 768px, mobile 390/375/320px, including menu, long content and form states; no horizontal scrolling or clipping.
- [ ] Keyboard-only test, focus order, reduced-motion test, contrast and accessibility scan complete.
- [ ] SEO metadata, canonical, social previews, sitemap, robots and structured data validated.
- [ ] Production build and existing tests pass; new route/form smoke tests pass; existing QuoteMatiq app behavior unchanged.
- [ ] No secrets, confidential files, unpublished personal information, sample placeholders, broken images or unintended external requests.
- [ ] Performance report includes measured results and known limitations; deployment and rollback documented.

### Codex handoff prompt

Copy this into Codex along with this file at the repository root:

```
Implement the complete Matiq Labs marketing website revamp using
MatiqLabs_Website_Revamp_Codex_Spec.md as the product, content, design
and engineering specification.

First inspect the repository, existing deployment, routes, brand assets,
form integrations and the actual available QuoteMatiq screens/features.
Preserve the existing working stack and isolate marketing changes from
the product application. Build on a feature branch. Do not deploy.

Use the approved positioning and public copy. Build a distinctive,
responsive, design-led website around the freight-signal motif and real
product evidence. QuoteMatiq is our only active product. Remove agency
positioning and CargoMatiq from active marketing. Do not fabricate features,
traction, testimonials, security credentials, founder details, images or
legal claims. Flag missing owner inputs, and keep placeholders out of
production.

Implement the required routes, actual demo conversion flow, responsive
layouts, accessibility, SEO, redirects and performance optimizations.
Run build/tests and verify at desktop and mobile sizes. Deliver code,
screenshots, actual test results, unresolved owner inputs and a deployment
and rollback plan. Follow the acceptance checklist. Use your judgement
for minor implementation details, but document material deviations.
```

---

**Final strategic constraint:** One company. One industry. One flagship product. One clearly defined customer problem. Let the depth of the product and quality of execution communicate AI-native ambition; do not rely on buzzwords to create that impression.
