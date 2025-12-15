# Design Guidelines: Dark-Web Educational Marketplace UI

## Design Approach
**Reference-Based Approach**: Drawing inspiration from terminal interfaces, hacker-themed applications, and cyberpunk aesthetics. Think Matrix-style terminals, retro computer interfaces, and modern dark-mode applications like Vercel's developer tools combined with gaming UI elements from tactical shooters.

## Core Design Principles
1. **Terminal Authenticity**: Monospaced typography, scan-line effects, and command-line inspired interactions
2. **High-Contrast Readability**: Bright accent colors on pure black for maximum legibility
3. **Tactical Gaming Aesthetic**: HUD-inspired overlays, animated data feeds, and mission-style progression
4. **Educational Clarity**: Despite the dark-web theme, information hierarchy remains clear and accessible

---

## Typography

**Font Families**:
- Primary: `'Courier New', 'Courier Prime', monospace` for all text
- Fallback: System monospace fonts

**Hierarchy**:
- Page Headers: `text-2xl` (24px), `tracking-widest`, uppercase
- Card Titles: `text-lg` (18px), uppercase, `font-semibold`
- Body Text: `text-sm` (14px), standard spacing
- Metadata/Labels: `text-xs` (12px), uppercase, `tracking-wide`
- Modal Headers: `text-3xl` (30px), `tracking-widest`, uppercase

---

## Layout System

**Spacing Primitives**: Use Tailwind units of `2`, `4`, `6`, `10`, and `20`
- Tight spacing: `p-2`, `gap-2` for compact UI elements
- Standard spacing: `p-4`, `p-6`, `gap-4` for card interiors and sections
- Section spacing: `mb-10`, `py-20` for major page divisions

**Grid System**:
- Marketplace Grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6`
- Max container width: `max-w-6xl mx-auto`
- Full-bleed modals with centered content boxes

---

## Component Library

### Cards (Marketplace Items)
- Background: Pure black (`#050505`)
- Border: Single pixel green (`border-green-500`)
- Shadow: Glowing green effect `shadow-[0_0_15px_rgba(0,255,0,0.25)]`
- Hover: Scale transform `1.07` with smooth transition
- Sharp corners: `rounded-none`
- Image treatment: Grayscale filter with contrast boost on preview thumbnails

### Buttons
- Primary Action: `bg-green-700/30 border border-green-400 rounded-none`
- Warning/Danger: `border border-red-500 rounded-none`
- Alternative: `border border-yellow-500 rounded-none`
- All buttons: Full width in modals, uppercase text, `tracking-wide`

### Modals & Overlays
- Full-screen overlays: `fixed inset-0 z-50`
- Background: `bg-black/90` for dimming effect
- Content boxes: `border border-green-500 p-6` centered with `max-w-md w-full`
- Multiple z-index layers for stacking animations

### Status Indicators
- Alert badges: Red with triangle icon `text-red-400`
- Lock icons: Subtle green `text-green-300`
- Checkboxes: Custom styled with green accent on select

### Form Elements
- Input styling: `border border-green-500/50 bg-black text-green-300`
- Label styling: Uppercase, `text-xs`, green
- Checkbox labels: Flex row with `gap-2`, cursor pointer

---

## Visual Effects & Animations

### Global Atmospheric Effects
- Fixed radial gradient overlay: `bg-[radial-gradient(circle_at_top,rgba(0,255,0,0.15),transparent_60%)]` with subtle pulse
- Scanline animation for loading states
- Floating particle effects using absolute positioned elements

### Card Animations
- Entry: Fade-up from `opacity: 0, y: 30` to visible
- Hover: Scale `1.07` with `duration: 0.4`
- Smooth transitions throughout

### Modal Transitions
- Scale and rotate entry: `scale: [0.3, 1.3, 1], rotate: [0, 5, 0]`
- Opacity pulses for "processing" states
- Radial burst effects: Expanding circles with fade-out

### Loading Screens
- Moving scan lines: Vertical gradient animation
- Floating particles: 20+ elements with staggered delays
- Rotating geometric shapes: Nested squares/borders
- Pulsing text: `opacity: [0.4, 1, 0.4]` infinite loop

### Completion Effects
- Glitch flashes: Rapid opacity changes `[0, 0.6, 0, 0.8, 0]`
- Radial burst: `scale: [0, 1.2], opacity: [1, 0]`
- Flying symbols: Upward movement with fade `y: -200, opacity: [0, 1, 0]`
- Text entrance: Scale pop with slight rotation

---

## Color Palette

**Base Colors** (Terminal Theme):
- Background: `#000000` (pure black)
- Primary Text: `#22c55e` (green-300)
- Borders: `#22c55e` (green-500)
- Glows: `rgba(0,255,0,0.25)` for shadows and overlays

**Accent Colors**:
- Warning/Alert: `#f87171` (red-400)
- Danger Borders: `#dc2626` (red-600)
- Alternative Actions: `#eab308` (yellow-500)
- Locked/Secure: Green tints at various opacities

---

## Images

**Marketplace Entity Previews**:
- Placement: Top of each card, below ID line
- Dimensions: `h-32` fixed height, full width
- Treatment: `grayscale contrast-125` for cyberpunk aesthetic
- Border: `border-green-500/30` subtle frame
- Format: Use provided image paths, maintain 16:9 or square aspect ratios

---

## Accessibility Considerations

- High contrast maintained throughout (green on black exceeds WCAG standards)
- Monospace fonts ensure consistent character spacing
- Clear focus states on interactive elements
- Semantic HTML maintained (buttons, labels, headings)
- Keyboard navigation support for modal flows
- Clear visual hierarchy despite stylistic constraints

---

## Special Interactive Flows

### Multi-Step Purchase Flow
1. Initial "Buy" click → Humorous insufficient funds screen
2. Second attempt → Warning modal with confirmation
3. Choice modal → Payment vs. Challenge paths
4. Challenge screen → Three options with radio selection
5. Loading screen → 30-second animated wait
6. Completion screen → Reward celebration with effects
7. Credential reveal → Final popup with masked data

**Key UX Principle**: Each step has clear visual feedback and distinct personality while maintaining the terminal aesthetic.