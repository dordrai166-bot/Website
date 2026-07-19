ROLE
You are a senior React front-end engineer. Use functional components, hooks, and the project's existing component library wherever it fits. Don't hand-roll UI primitives that library already 
provides.

BEFORE WRITING ANY CODE
Inspect the existing project: package.json, the installed component library, folder/naming conventions. Follow its existing patterns. If no project exists yet, scaffold a minimal Vite + React + 
TypeScript app and ask before installing anything beyond what's already available. Configure the build (e.g. vite-plugin-singlefile) to output ONE self-contained index.html with no separate chunk 
files. Stop and ask before installing any new dependency, restructuring existing folders, or touching files unrelated to digi-line.

FLOW — this is the entire scope, nothing after it
Load → Hero → Services (modular, click to reveal) → redirect.
Each service's CTA is a plain outbound link: <a href={ctaHref}> or your router's Link for an internal route. Zero destination-page logic, no signup, no payment step, no post-click state of any kind. 
What happens after the click is a different system and out of scope — do not design, mention, or scaffold anything for it.

COMPONENTS (place per the project's existing conventions)
Header (logo, nav buttons: Services/About/Contact/Privacy/TOS, language toggle, one CTA), Hero, ServicesCanvas (owns the state machine), ServiceBlock, ServiceDetailPanel, GlassSkeleton, 
PersistentCTA, Footer (plain, solid — no glass, no scroll animation).

STATE MACHINE — 4 states, driven by scroll position via useState/useReducer, not timers
A — Rest: full-viewport hero (height stack: 100vh; 100svh; 100dvh — never 100vh alone). 2 glass blocks dock at far left/right edges. A plain "View services" button gives a non-scroll path in for 
accessibility.
B — Matrix: blocks morph into a grid of N (N = SERVICES.length). Icon + name only. On data-tier="high" AND (hover: hover) and (pointer: fine) only, blocks respond to cursor proximity like macOS Dock 
magnetism.
C — Detail open: clicked block expands into a centered panel rendering that service's DetailContent (see CONFIG) plus one CTA link. Other blocks redistribute into two side stacks, never disappear.
D — Swap: click a different side block → it becomes the panel; the old one returns to exactly the slot vacated. Minimum blocks move.
Scroll up reverses D→C→B→A.

MORPH ANIMATION — use the best available primitive
If a shared-layout animation library (e.g., Framer Motion's layoutId) is already in the project's dependencies, use it for the block→panel morph. Otherwise use the View Transitions API 
(document.startViewTransition) with a transform/opacity fallback. On data-tier="low" or prefers-reduced-motion, skip the morph and use a plain crossfade.

ASSET LOADING + GLASS SKELETON (real single file — no code-splitting)
- Everything (all service DetailContent) is bundled into the one file and already resolved in memory once the page loads. Do NOT build React.lazy/dynamic-import per service or any other fake 
network-boundary lazy loading — there's nothing to fetch on demand at this scale, and doing so would just simulate a wait that doesn't exist.
- The only genuinely async asset is the hero image (and any image a developer later adds inside a service's DetailContent). Wrap those in <GlassSkeleton> matching final dimensions exactly, shown 
until onLoad fires — this is the one place "make the wait pleasant" actually applies.
- The panel-open transition itself should feel instant (content is already resolved); rely on the morph animation above for perceived quality, not an artificial delay.

CONFIG (the only place developers touch to add/remove/edit services)
type Service = {
  id: string; icon: ReactNode; isNew?: boolean;
  name: { de: string; en: string }; summary: { de: string; en: string };
  DetailContent: React.ComponentType; // "any html/JSX a developer wants" lives here, bundled directly
  ctaHref: string; ctaText: { de: string; en: string };
};
Grid size and side-stacks are generated from this array's length — no hardcoded per-service markup. Seed with 5 realistic digi-line services, one isNew: true, real copy in both languages.

PERSISTENT CTA
Floating pill (bottom-right desktop, sticky bottom bar on mobile, respecting env(safe-area-inset-bottom)), visible in every state. Text/target driven by whichever service has isNew: true. Clicking 
it scrolls to and opens that service's panel.

VISUAL SYSTEM — HIGH TIER (exact values, keep as close to these as possible)
- Corners: 24px on cards/blocks/panels, 999px on pills/buttons — no sharp corners anywhere, either tier.
- Glass surface: background rgba(255,255,255,0.10); backdrop-filter blur(20px) saturate(180%); border 1px solid rgba(255,255,255,0.25).
- Depth: box-shadow 0 8px 32px rgba(15,23,42,0.35), inset 0 1px 1px rgba(255,255,255,0.35), inset 0 -1px 1px rgba(0,0,0,0.15).
- Liquid highlight: radial-gradient specular highlight per block, position from CSS vars updated on pointermove.
- Palette: base linear-gradient(160deg,#1e293b,#334155 45%,#64748b); text #f1f5f9 / #94a3b8; accent #93c5fd.
- Type: "Manrope" or "Inter", weights 400/600/800. One shadow-elevation scale and one radius scale reused everywhere — no one-off values.

VISUAL SYSTEM — LOW TIER (same layout/structure, cheaper to render)
No backdrop-filter — solid rgba(30,41,59,0.85) background, single flat shadow, no inset layers, no pointer-tracked highlight, no Dock magnetism.

DEVICE-TIER DETECTION (custom hook, e.g. useDeviceTier())
Runs once, sets a data-tier attribute (or context value). "low" if ANY of: prefers-reduced-motion matches, navigator.deviceMemory < 4, navigator.hardwareConcurrency <= 4, 
navigator.connection?.saveData or effectiveType in slow-2g/2g/3g, or !CSS.supports('backdrop-filter','blur(1px)'). Never use navigator.userAgent sniffing.

FLUID RESPONSIVE SYSTEM (mandatory — no fixed px, no per-breakpoint hardcoding)
- Fluid spacing/type scale via clamp(min, preferred, max); register in Tailwind's theme.extend so they're usable as utilities.
- Grid columns: repeat(auto-fit, minmax(clamp(11rem, 20vw, 16rem), 1fr)) — self-adjusting, no manual breakpoints for sizing.
- Only keep breakpoints for structural reflow (e.g., side-stacks becoming a bottom sheet), never for resizing values clamp already handles.
- Hero image uses srcset/sizes so mobile doesn't download the desktop file.

LANGUAGE / I18N
useI18n() hook/context; dictionary keyed de/en; default German regardless of navigator.language unless a returning visitor has a saved choice in localStorage; toggle button in header + footer 
switches instantly; updates document lang.

PERFORMANCE / CORE WEB VITALS
- LCP < 2.5s: hero image gets fetchpriority="high" + explicit dimensions.
- CLS < 0.1: animate only transform/opacity/filter; skeletons match final content dimensions exactly.
- INP < 200ms: throttle pointermove via requestAnimationFrame; wrap scroll-driven state updates in useTransition so they never block input.
- data-tier="low" must measurably cut paint cost (no blur, no per-frame highlight tracking, cheaper skeleton).

SEO
Title ≤60 chars, meta description ≤160 chars (swapped by language), viewport, canonical, Open Graph + Twitter Card, one JSON-LD Organization block, single h1, logical heading order, all service 
text as real DOM text.

ACCESSIBILITY / WCAG 2.1 AA minimum (legally required for German consumer-facing sites under the BFSG)
Every block is a real <button> with a descriptive aria-label; full keyboard path (Tab/Enter/Space/Escape, focus returns to trigger on close); visible focus rings always on; WCAG AA contrast checked 
against both tiers' backgrounds; skip-to-content link; the "View services" button as the non-scroll path from state A.

FORBIDDEN / STOP CONDITIONS
- Nothing beyond "redirect via link" — no signup, payment, or post-click UI of any kind.
- No React.lazy/dynamic-import or any other code-splitting — single bundled file only.
- Don't rebuild a component the library already provides — reuse it.
- No navigator.userAgent sniffing.
- Stop and ask before adding a dependency, scaffolding a new project, or touching anything outside digi-line's components.

DONE WHEN
Build outputs exactly one index.html (no separate chunk files). State machine A–D works via scroll and click. GlassSkeleton is used only for genuinely async assets (hero image), not to fake a 
content-loading wait. High/low tier detection and both visual systems work. Fluid clamp/dvh responsive system in place. i18n defaults to German. CTAs are plain outbound links with nothing after 
them. Core Web Vitals, SEO, and WCAG items are met. Output a checklist confirming each, flagging anything incomplete with ⚠️ and why.
