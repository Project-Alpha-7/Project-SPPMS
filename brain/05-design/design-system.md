# Design System and How the Site Uses It

**Current: Material Design 3 (v3, 2026-12-14).** Source: the user's Stitch export
"PrintFlow OS — Google Material Design 3" (migrated copy of project `15747305669043123223`).
The design note is kept at `design-source/material3-design-system.md`. The earlier CMYK "Industrial Editorial
Prepress" look (Times New Roman) is retired; it is still in git history.

## Identity
- Brand: **PrintFlow** (customer site) / **PrintFlow OS** (admin console). Final naming is still an open question.
- Colour: Google Blue primary `#0B57D0` (dark theme `#A8C7FA`), tonal containers `#D3E3FD` / `#C2E7FF`,
  canvas `#F8FAFD` (dark `#131314`), cards `#FFFFFF` (dark `#1E1F20`), hairlines `#E0E3E7`.
- Accent strip: gradient blue → cyan → violet → magenta (`.cmyk-strip` class, name kept for compatibility).
- Type: **Outfit** for headings/display, **Roboto** for body, **Roboto Mono** for small uppercase labels, IDs and timestamps.
- Shape: cards 24px radius, inner containers 16px, buttons, chips and nav pills fully rounded.
- Motion: 180ms / 300ms, `cubic-bezier(0.2, 0, 0, 1)`. Reduced motion is respected.
- Don'ts from the design note: no cluttered 7-column KPI strips, no all-caps overload, **no sidebar on desktop**.

## How the live site implements it
- **Polish pass (2026-12-14, "mix all"):** Material 3 base + ROG-style **dark cinematic bands** (home hero, "How it works",
  inner page headers, admin sign-in panel, footer). They stay dark in both themes, with blue/violet/red glow, a precision grid,
  angled edges, the angled `.tag` eyebrow, `.text-energy` gradient text (blue → violet → red), glass panels and a cut-corner hero frame.
  Motion: hero entrance only (transform/opacity, reduced-motion safe), button press scale 0.97, interruptible dialog and
  popover transitions, dialogs as bottom sheets on phones, energy underline on product cards, tracking bar fill.
  Phone feel: no tap flash, hover only on real pointers (`hoverOnlyWhenSupported`), `viewport-fit=cover`, theme-color,
  16px inputs, opaque bars on phones (blur only on desktop).
- **Motion layer (`src/js/motion.js`, customer pages only; admin stays calm):** cross-page View Transitions (header and bottom nav
  hold still), one-time staggered scroll reveals (failsafe: position polling, force-finish, nothing left hidden), hero
  spotlight that follows the pointer (desktop), CTA shine sweep, estimate tick on price change, configurator checks that pop in,
  step-line fill, toast scale-in, pulsing "In Progress" stage, drawn success check with burst on confirmation.
  Transform/opacity only, interruptible, and off under `prefers-reduced-motion`.
- `public/js/tw-config.js`: Tailwind tokens mapped to `rgb(var(--c-<token>))`, plus M3 fonts, radii and type scale.
  It applies the saved theme before first paint.
- `public/css/site.css`: light and `.dark` token values, plus `.btn` (pills), `.field`, `.chip` (tonal pills), `.card`,
  `.nav-pill`, `.bottom-nav`, `.m3-bar` and `.demo-flag`.
- Accent token names: `accent-blue`, `accent-magenta`, `accent-violet`, `accent-cyan` (replaced the old `cmyk-*` names).
- **Customer site:** sticky M3 top app bar with pill nav on desktop (≥1024px), and an M3 **bottom navigation bar**
  (Home, Products, Track, My orders) on phones and tablets. Pages stay responsive web layouts. Footer unchanged in content.
- **Admin:** top app bar with icon pills (Overview, Orders, Production, Payments, Inventory, Reports), a Portal/Admin switch,
  theme toggle and a user menu (customer site, reset demo data, sign out). Below 1024px the pills scroll sideways.
  There is no sidebar. The dashboard shows 4 KPI cards.
- Theme toggle: switches every token and is remembered per browser (`localStorage` key `pf-theme`).

## Reference screens (16, as exported, at `/design.html`)

| Desktop (1280) | Mobile (390) |
| --- | --- |
| Admin Dashboard Overview | Home |
| Production Workflow & Digital Job Cards | Product Catalogue |
| Print Specification, Preflight & Order Tracking | Product Configurator |
| Admin Login | Artwork Upload |
| Order Management | Checkout |
| Payments | Order Confirmation |
| Inventory | Order Tracking |
| Reports | Account & Order History |

The gallery renders live, scaled thumbnails (the old PNG screenshots were removed because they showed the retired design).
Their images load from Google's image host.

## Content in the Stitch screens that the site deliberately does NOT copy
- Prices in `$`. The site uses ₹ with GST.
- "Automated preflight checks", live machine telemetry, sensor readings, ISO/FOGRA claims, WhatsApp alerts,
  "Enterprise tier" accounts. These conflict with scope (see `04-architecture/business-rules.md` rule 14 and `00-overview/scope.md`).
- Made-up KPIs. Dashboard numbers come from the data layer, and demo orders are labelled.

## Logo
The live site uses an icon mark (print icon in a tonal rounded square) in `layout.js`. A real logo is still needed
(see open questions).
