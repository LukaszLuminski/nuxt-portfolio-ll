---
name: Lukasz Luminski Portfolio
description: A quiet, precise, atmospheric frontend studio.
colors:
  primary: 'hsl(var(--primary))'
  secondary: 'hsl(var(--secondary))'
  background: 'hsl(var(--background))'
  foreground: 'hsl(var(--foreground))'
  card: 'hsl(var(--card))'
  muted: 'hsl(var(--muted))'
  muted-foreground: 'hsl(var(--muted-foreground))'
  border: 'hsl(var(--border))'
  section-dark: '#05070c'
  panel-dark: '#090c12'
  white: '#ffffff'
  control-ink: '#020617'
  sky-light: '#bae6fd'
typography:
  display:
    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif'
    fontSize: '3.25rem'
    fontWeight: 400
    lineHeight: 1.08
  headline:
    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif'
    fontSize: '2.3rem'
    fontWeight: 600
    lineHeight: 1.25
  title:
    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1.25rem'
    fontWeight: 600
    lineHeight: 1.375
  body:
    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif'
    fontSize: '0.875rem'
    fontWeight: 600
    letterSpacing: '0.22em'
rounded:
  default: '4px'
spacing:
  tag-gap: '8px'
  grid-gap: '16px'
  panel: '20px'
  panel-wide: '24px'
  split-gap: '56px'
  section: '80px'
  section-wide: '112px'
components:
  button-primary:
    backgroundColor: '{colors.white}'
    textColor: '{colors.control-ink}'
    rounded: '{rounded.default}'
    height: '48px'
    padding: '0 20px'
  button-outline:
    textColor: '{colors.white}'
    backgroundColor: 'rgba(0,0,0,0.2)'
    rounded: '{rounded.default}'
    height: '40px'
    padding: '0 12px'
  input:
    backgroundColor: 'rgba(9,12,18,0.85)'
    textColor: '{colors.white}'
    rounded: '{rounded.default}'
    height: '48px'
    padding: '0 16px'
  chip:
    backgroundColor: 'rgba(224,242,254,0.035)'
    textColor: 'rgba(240,249,255,0.68)'
    rounded: '{rounded.default}'
    padding: '4px 10px'
  card:
    backgroundColor: 'rgba(9,12,18,0.85)'
    rounded: '{rounded.default}'
    padding: '20px'
---

# Design System: Lukasz Luminski Portfolio

<!-- impeccable:design-map -->
Name: Lukasz Luminski Portfolio
Colors: primary: primary hsl(var(--primary)); secondary: secondary hsl(var(--secondary)); neutral: background hsl(var(--background)); primary: sky-light #bae6fd (+9 more in the sidecar)
Fonts: Inter (display, headline, title, body, label)
Spacing: tag-gap 8px, grid-gap 16px, panel 20px, panel-wide 24px, split-gap 56px, section 80px, section-wide 112px
Radius: default 4px
North Star: "The Frontend Studio"
Rules:
- The Light Is Secondary Rule. Keep decorative blue and amber lighting subordinate to text and project imagery.
Elevation:
- Surface line: inset 0 1px 0 rgba(255,255,255,0.08)
- Card hover: 0 24px 70px rgba(3,7,18,0.48)
- Primary control glow: 0 0 24px rgba(255,255,255,0.10)
- Assistant panel: 0 30px 100px rgba(0,0,0,0.68)
Components:
- Assistant composer: a sky-tinted dictation control beside the white send button, with a note about OpenAI transcription above the field.
Don't:
- Treat this documentation pass as permission to replace the existing identity.
- Turn metadata chips into controls without explicit interaction requirements.
- Assume every component uses the semantic primary blue; many use white and pale sky variants.
- Treat recorded low-opacity text or focus states as proof of accessibility compliance.
Do:
- Keep project imagery and readable content ahead of ambient effects.
- Reuse Inter, small corners, fine borders, and the existing dark surface hierarchy.
- Preserve responsive stacking, independent links, and reduced-motion behavior.
- Trace component-specific values to the source before applying a global semantic token.
Map: assets/css/main.css
Map: tailwind.config.ts
Map: components/portfolio/
Map: features/
Map: pages/
Full: .impeccable/design-full.md (read a section when you need its detail)
