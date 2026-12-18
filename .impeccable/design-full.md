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

## Overview

**Creative North Star: "The Frontend Studio"**

A personal studio for professional interface craft: quiet, precise, and atmospheric. Near-black surfaces frame real project imagery, while clear typography and restrained controls keep the work legible.

Depth comes from layered tones, fine borders, and ambient lighting. Components are refined and restrained, with compact corners and subtle state changes. This document records the incumbent implementation; it does not establish a redesign or certify accessibility.

**Key Characteristics:**

- Dark surfaces with cool highlights and occasional warm lighting.
- Inter typography with clear headings and tracked uppercase labels.
- Fine borders, small corners, and restrained ambient depth.
- Real project imagery and a photographic hero.

Sources: `assets/css/main.css`, `tailwind.config.ts`, `components/portfolio/`, `features/`, and `pages/`. Frontmatter captures reused values; local component values remain relevant where noted. Global semantic tokens and hard-coded sky/white treatments coexist in the current code.

## Colors

The palette pairs Clear Sky Blue and Warm Amber with a near-black neutral foundation.

### Primary

- **Clear Sky Blue** (`primary`): the semantic accent and focus-ring hue. In the implemented sections, pale sky variants carry eyebrows, dividers, links, and cool lighting; primary buttons are white rather than blue.
- **Pale Sky** (`sky-light`): recurring lighter accent for links, labels, and focus treatment, frequently with reduced opacity.

### Secondary

- **Warm Amber** (`secondary`): the semantic warm accent. Actual section lighting also uses amber and brown radial gradients; external-link hover borders and assistant error treatments use amber variants.

### Neutral

- **Midnight Foundation** (`background`, `section-dark`): global canvas and repeated section/header ground.
- **Ink Panels** (`card`, `panel-dark`, `muted`): layered content and control surfaces.
- **Soft White** (`foreground`, `white`): headings, bright controls, and text; body copy commonly uses white at 66–72% opacity.
- **Quiet Grey** (`muted-foreground`, `border`): semantic subdued copy and boundaries. Components frequently override boundaries with white at 10–15% opacity.
- **Control Ink** (`control-ink`): dark text on white controls.

**The Light Is Secondary Rule.** Keep decorative blue and amber lighting subordinate to text and project imagery.

## Typography

Inter is the display and body family, followed by UI sans-serif and system fallbacks. The bundled variable Latin font supports weights 300–800 and uses swap loading. No separate display or mono family defines the interface.

- **Display:** the desktop hero introduction uses the frontmatter display role; mobile reduces to 1.82rem. Its following role line is 2.77rem desktop and 1.55rem mobile.
- **Headline:** section headings use the headline role from the small breakpoint, reducing to 1.875rem on mobile. Blog index headings use a separate 2.5rem desktop size.
- **Title:** project and skill headings use the title role.
- **Body:** section descriptions use the body role, often increasing to 1.125rem on larger screens. Card descriptions use 0.875rem with 1.5rem line height. Article prose uses 1rem with 1.9 line height and paragraph widths up to 72ch.
- **Label:** eyebrows use the label role in uppercase. Divider labels use slightly tighter 0.2em tracking; tags are 0.75rem, medium weight, and normal case.

## Layout

The centered Tailwind container uses horizontal padding of 16px by default, 24px at the small breakpoint, and 32px at large. Container widths follow Tailwind's default breakpoint caps except the 2xl cap, which is 1180px. Do not treat 1180px as a universal maximum: the inherited xl cap is 1280px.

Sections typically use the section spacing tokens. Split layouts stack on mobile and become `minmax(270px,0.58fr) minmax(0,1.42fr)` at large widths, with the heading sticky 112px from the top. Project grids progress from one column to two at medium and up to three at large; the client group remains two columns beside its introduction. Card padding increases from 20px to 24px where implemented.

The fixed navigation is 56px tall on mobile and 80px at medium widths. Desktop links become a menu button below medium. The hero fills at least the dynamic viewport on mobile, with a mobile-specific image source. Its content is vertically centered between 56px top padding and a 64px bottom reserve matching the height and bottom offset of the fixed assistant trigger, with 24px inner vertical padding. Short viewports allow the section to grow with its content. Desktop keeps the existing viewport height and spacing. Page layouts support a minimum body width of 320px. Standard breakpoints are 640, 768, 1024, 1280, and 1536px; a separate tall variant activates at 860px viewport height.

## Elevation & Depth

Layered depth with ambient shadows: tonal panels and fine borders separate content, while radial illumination and diffuse shadows add atmosphere. Section backgrounds often include a faint 44px grid. The hero combines photography with dark overlays; the header gains a translucent dark surface and blur after scrolling or opening navigation.

- **Surface line:** `inset 0 1px 0 rgba(255,255,255,0.08)`.
- **Card hover:** `0 24px 70px rgba(3,7,18,0.48)`.
- **Primary control glow:** `0 0 24px rgba(255,255,255,0.10)`, increasing to `0 0 34px rgba(255,255,255,0.18)` on the applicable hover state.
- **Assistant panel:** `0 30px 100px rgba(0,0,0,0.68)` on larger screens.

Project and skill cards use a pointer-positioned cool spotlight. Most component transitions take 300ms; project image scale/opacity takes 500ms. The global reduced-motion query reduces animations and transitions to 0.01ms and disables smooth scrolling through CSS.

## Shapes

Most cards, buttons, inputs, and tags use the small default corner radius. Fine one-pixel borders define their silhouettes. Fully rounded corners are reserved for controls such as the mobile menu button. Project thumbnails use a 16:10 frame. Capture new homepage thumbnails at 16:10 to preserve the full header, and hide browser scrollbars and dismiss temporary overlays before capture. The portrait uses 2:3. Broad pill shapes are not the recurring container language.

## Components

### Buttons

Refined and restrained. White primary controls use dark text, semibold labels, compact corners, and pale-sky hover backgrounds. Contact submission is 48px tall; project actions are 40px. Outline project links use translucent black with fine white borders, turning amber at hover. Hero actions are a distinct full-width uppercase variant: translucent white, 48px mobile and 54px desktop, with tracked labels. The résumé action uses a white outline.

### Inputs

Dark, quiet fields with 16px text, 48px height, fine white borders, and 16px horizontal inset. Focus changes the border to pale sky and adds a two-pixel translucent sky ring. Placeholders use white at 30% opacity. Textareas share the treatment with taller, resizable content space. Disabled submit controls lower opacity and show a blocked cursor; feedback is displayed beneath the form actions.

### Navigation

A fixed, initially transparent header with a two-tone name mark. Desktop links use 18px regular type and an animated one-pixel underline for hover and active state. Mobile navigation opens a bordered dark panel with full-width rows and subtle selected backgrounds. Preserve the existing expanded and current-state attributes.

### Chips

Small, non-interactive metadata tags with pale sky text, a very faint sky fill, fine sky borders, and compact padding. They label project technologies and skill highlights; they are not filter controls.

### Cards / Containers

Project and skill cards share fine white borders, a small radius, inset top light, dark inner panels, and hover illumination. Project imagery begins slightly dimmed and scales to 1.035 on hover. The whole project card links to details, with external actions layered above that link. Preserve independent action targets.

### Section Dividers

Uppercase pale-sky labels precede a one-pixel horizontal line fading from sky through white to transparent. This repeated pattern organizes project groups and supporting content without a heavy heading block.

### Portfolio Assistant

A fixed edge trigger opens a dark conversation panel. It occupies the viewport on mobile and becomes a bordered, shadowed 420px panel on larger screens. User messages use white bubbles; assistant replies use pale text with a cool left rule, and errors use warm accents. The composer echoes the contact fields and white primary controls.

The composer places a 40px sky-tinted microphone button beside the white send button. A square stop icon and tinted fill indicate recording. A note above the field names OpenAI as the transcription provider, then reports recording, transcription, and recovery states. The English transcript fills the editable draft for review before sending.

## Do's and Don'ts

### Do

- Keep project imagery and readable content ahead of ambient effects.
- Reuse Inter, small corners, fine borders, and the existing dark surface hierarchy.
- Preserve responsive stacking, independent links, and reduced-motion behavior.
- Trace component-specific values to the source before applying a global semantic token.

### Don't

- Treat this documentation pass as permission to replace the existing identity.
- Turn metadata chips into controls without explicit interaction requirements.
- Assume every component uses the semantic primary blue; many use white and pale sky variants.
- Treat recorded low-opacity text or focus states as proof of accessibility compliance.
