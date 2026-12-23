---
name: VoxScan Design System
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
  on-surface-variant: '#c4c7c8'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c6c6c6'
  primary: '#ffffff'
  on-primary: '#2f3131'
  primary-container: '#e2e2e2'
  on-primary-container: '#636465'
  inverse-primary: '#5d5f5f'
  secondary: '#d3fbff'
  on-secondary: '#00363a'
  secondary-container: '#00eefc'
  on-secondary-container: '#00686f'
  tertiary: '#fffeff'
  on-tertiary: '#2f3034'
  tertiary-container: '#e2e1e6'
  on-tertiary-container: '#636467'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1a1c1c'
  on-primary-fixed-variant: '#454747'
  secondary-fixed: '#7df4ff'
  secondary-fixed-dim: '#00dbe9'
  on-secondary-fixed: '#002022'
  on-secondary-fixed-variant: '#004f54'
  tertiary-fixed: '#e3e2e6'
  tertiary-fixed-dim: '#c7c6ca'
  on-tertiary-fixed: '#1a1b1f'
  on-tertiary-fixed-variant: '#46474a'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  headline-xl:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Sora
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.1em
  button-text:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1200px
  margin-desktop: 64px
  margin-mobile: 20px
  gutter: 24px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style

The design system is built on a foundation of **Sleek Minimalism** infused with **High-Tech Precision**. It is designed for a professional audience that values efficiency and "prosumer" grade tools for media conversion. 

The brand personality is authoritative yet frictionless. It evokes a sense of "studio quality" through the use of deep, dark backgrounds paired with metallic accents and sharp, intentional glows. The interface should feel like a high-end audio workstation: responsive, tactile, and exceptionally clear. 

Visual elements prioritize the transformation of media—turning the "analog" (image/audio) into the "digital" (text/data)—using light as a primary metaphor for the "scanning" process.

## Colors

The palette is derived from the high-contrast environment of a recording studio. 
- **Primary (Silver):** Used for typography and primary actions. It mimics the brushed aluminum of high-end microphone hardware.
- **Secondary (Cyan Glow):** A functional accent used sparingly for "scanning" states, active indicators, and high-priority calls to action.
- **Tertiary (Charcoal):** Provides subtle separation for containers and secondary information.
- **Neutral (Deep Obsidian):** The canvas. A true-black and near-black range to provide maximum contrast for the metallic and glowing elements.

Functional colors for Error, Success, and Warning should use desaturated, high-luminance versions of red, green, and amber to maintain the dark-mode aesthetic without feeling muddy.

## Typography

The typography system uses a tri-font approach to balance character and utility. 
- **Sora** is the display face, chosen for its geometric, futuristic structure that feels technical yet accessible.
- **Hanken Grotesk** handles the heavy lifting of body text, providing a clean, modern grotesque feel that ensures high readability against dark backgrounds.
- **JetBrains Mono** is used for labels and technical data (like timestamps, file sizes, or conversion status), reinforcing the "tool" nature of the product.

Tight letter-spacing is preferred for headlines to maintain a "dense," premium feel. Body text requires slightly increased line height to prevent "haloing" effects on dark backgrounds.

## Layout & Spacing

This design system utilizes a **12-column fluid grid** for desktop and a **4-column grid** for mobile. 

The layout philosophy is "Centric and Focused." Following the provided sketch, the interface uses a wide sidebar for navigation and a large, prominent content area for the media conversion tools. 

Vertical rhythm is governed by an 8px base unit. Component-level spacing (stack-sm) is tight to keep related controls together, while section-level spacing (stack-lg) is generous to maintain the minimalist, premium aesthetic. Gutters are fixed at 24px to ensure breathing room between the dashboard cards and the navigation sidebar.

## Elevation & Depth

Depth is achieved through **Tonal Layering** and **Subtle Inner Glows** rather than traditional drop shadows.

- **Level 0 (Base):** Obsidian (#0D0D0D).
- **Level 1 (Sidebar/Cards):** Dark Charcoal (#1A1A1A).
- **Level 2 (Modals/Popovers):** Slate (#262626) with a 1px solid Silver border at 10% opacity.

To mimic the microphone's metallic rim, active elements and containers should feature a subtle "Top Light"—a 1px semi-transparent highlight on the top edge. High-priority interactive elements (like the conversion button) utilize a soft, Cyan backdrop blur to create a "glowing" effect that feels like light reflecting off a dark surface.

## Shapes

The shape language is **Refined and Modern**. 

A base roundedness of `0.5rem` (8px) is applied to all primary containers and buttons. This creates a balanced look that is neither too aggressive (sharp) nor too playful (pill). 

Secondary elements like small tags or status indicators should use `rounded-lg` (1rem) to distinguish them from functional controls. Profile avatars and specific "Start" buttons may use circular or pill shapes to draw immediate visual attention as per the sketch's callouts.

## Components

### Buttons
- **Primary:** Solid Silver (#E2E2E2) with Obsidian text. No shadow.
- **Secondary:** Ghost style with a 1px Silver border and a subtle hover glow in Cyan.
- **Action Icons:** Transparent backgrounds with Silver icons that turn Cyan on hover.

### Input Fields
Inputs should be dark (#1A1A1A) with a bottom-only 2px border that "activates" by turning Cyan when focused. Use JetBrains Mono for placeholder text to emphasize the data-entry aspect.

### Navigation Sidebar
The sidebar should feel like a solid block of tech hardware. Active links are indicated by a vertical Cyan bar on the left and a change in text weight. 

### Progress/Scan Bar
When converting media, use a linear progress bar with a Cyan gradient and a "glow" head that moves across the track, simulating a light scan.

### Cards
Cards (as seen in the sketch for the "Image of Group" area) should have a subtle 1px border. The header of the card uses the `label-caps` typography style.