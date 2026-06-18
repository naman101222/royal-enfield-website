---
name: Chrome Heritage
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c5c6ca'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8f9194'
  outline-variant: '#44474a'
  surface-tint: '#c4c7ca'
  primary: '#ffffff'
  on-primary: '#2d3134'
  primary-container: '#e0e2e6'
  on-primary-container: '#626568'
  inverse-primary: '#5c5f62'
  secondary: '#e9c349'
  on-secondary: '#3c2f00'
  secondary-container: '#af8d11'
  on-secondary-container: '#342800'
  tertiary: '#ffffff'
  on-tertiary: '#313030'
  tertiary-container: '#e5e2e1'
  on-tertiary-container: '#656464'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e0e2e6'
  primary-fixed-dim: '#c4c7ca'
  on-primary-fixed: '#191c1f'
  on-primary-fixed-variant: '#44474a'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Archivo Narrow
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Archivo Narrow
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: 0.02em
  headline-lg-mobile:
    fontFamily: Archivo Narrow
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 38px
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
---

## Brand & Style

This design system embodies the "Modern Classic" philosophy, specifically tailored for the Royal Enfield Continental GT 650 Chrome Edition. It targets a demographic that appreciates mechanical honesty, heritage engineering, and premium craftsmanship. The personality is authoritative, masculine, and sleek, evoking the same emotional response as a high-end garage or a luxury horology workshop.

The visual style is a fusion of **Minimalism** and **Tactile Modernism**. It leverages high-contrast layouts with vast whitespace to mirror the expansive feel of the open road, while incorporating subtle metallic textures and sharp architectural lines. The interface should feel as precise and polished as the chrome tank of the motorcycle it represents.

## Colors

The palette is rooted in the "Mister Clean" chrome finish and the dark mechanical underpinnings of the Cafe Racer.

- **Primary (Chrome/Silver):** Used for headlines and high-priority interactions. This isn't a flat grey; it represents reflected light.
- **Secondary (Heritage Gold):** Reserved for accentuation—call-to-actions, badges, and highlights. This mimics the warm glow of the engine emblems and neon signage.
- **Neutral (Obsidian & Ink):** The background is a deep, layered black (#0A0A0A), providing a "canvas of midnight" that makes the chrome and gold elements pop with high-end intensity.
- **Status Colors:** Success and Error states should be muted to maintain the premium aesthetic, using deep forest greens and oxblood reds rather than bright neon variants.

## Typography

The typography strategy employs a "High-Low" mix. 

**Archivo Narrow** is the engine of the system—bold, condensed, and authoritative. It is used for all major headings and display text, evoking vintage racing posters and technical specification sheets. 

**Manrope** provides a modern, balanced contrast for body text, ensuring high legibility for technical details and storytelling. 

**Geist** is used for labels and technical data points (e.g., CC, BHP, Torque), providing a monospaced, engineer-focused feel that reinforces the precision of the machine. Use generous letter spacing for labels to increase the "boutique" feel.

## Layout & Spacing

The design system utilizes a **Fixed Grid** on desktop (12 columns) and a **Fluid Grid** on mobile (4 columns). 

The spacing rhythm is based on an 8px base unit. To achieve the "Modern Classic" look, we use unconventional, asymmetric white space. Large imagery of the motorcycle should often break the grid or bleed off-edge to create a sense of motion. 

- **Desktop:** 64px side margins to create a focused, gallery-like feel.
- **Mobile:** 20px margins with tight gutters to maximize the impact of the metallic textures.
- **Vertical Rhythm:** Use large padding blocks (80px, 120px, 160px) between sections to allow the product photography to "breathe."

## Elevation & Depth

Depth is conveyed through **Tonal Layering** rather than traditional drop shadows. 

The background is `#0A0A0A`. Elevated elements (like cards or menus) use a slightly lighter `#1A1A1A` with a 1px solid border in `#2A2A2A` to define the edge. This mimics the machined edges of engine fins.

For high-priority interactive elements, use a **Chrome Gradient** (a multi-stop linear gradient from silver to white to dark grey) to create a metallic luster. Background blurs (20px+) should be used on navigation bars to give a "glass and steel" feel, reminiscent of a showroom window.

## Shapes

The shape language is **Sharp (0)**. 

To reflect the heritage and "masculine" aesthetic, we avoid soft, bubbly corners. All buttons, cards, and input fields should have 0px border-radius. This creates a architectural, rigid, and disciplined appearance. The only exceptions are circular elements that mimic physical gauges or the motorcycle's headlight, which must be perfectly round (9999px).

## Components

- **Buttons:** Primary buttons use the Heritage Gold (#D4AF37) with black Archivo Narrow text. Secondary buttons are "Ghost" style: sharp 1px chrome borders with no fill.
- **Cards:** Cards are used sparingly. They feature a #1A1A1A fill, no shadow, and a 1px top-border in Heritage Gold to signify importance.
- **Input Fields:** Bottom-border only, using the Chrome/Silver color. Labels appear in Geist Monospaced above the line.
- **Chips/Badges:** Small, rectangular tags with #2A2A2A backgrounds and silver Geist text, used for specs like "648cc" or "Twin Cylinder."
- **Navigation:** A minimalist top bar with a backdrop blur and a centered, high-contrast logo. Use a simple 'plus' (+) icon for expandable technical details to keep the UI clean.
- **Gauges:** Custom data visualization components should mimic the twin-pod instrument cluster of the Continental GT, using circular strokes and Gold accents.