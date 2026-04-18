# Design Brief: Tourist Medical Help India

## Direction
Medical Trust Light — clean, accessible, urgent-when-needed for tourist healthcare. Medical green + blue palette with white clarity.

## Tone
Minimal medical authority: high-contrast white space, green CTAs, calming blue accents, red emergency only for life-threatening urgency.

## Differentiation
Medical green primary + blue secondary (not generic SaaS purple); floating WhatsApp button + 44px targets deliver mobile-first urgency; section rhythm alternates white/muted/red/white for trust progression.

## Color Palette

| Token       | OKLCH        | Role                        |
| ----------- | ------------ | --------------------------- |
| background  | 0.99 0 0     | Page background (white)     |
| foreground  | 0.12 0 0     | Primary text                |
| card        | 1.0 0 0      | Elevated surfaces           |
| primary     | 0.5 0.22 163 | Medical green (trust/CTA)   |
| secondary   | 0.62 0.2 257 | Medical blue (calm/accent)  |
| accent      | 0.68 0.25 47 | Warm orange (highlights)    |
| destructive | 0.55 0.22 25 | Emergency red               |
| muted       | 0.95 0 0     | Section alternation         |

## Typography
- Display: Figtree bold — headlines, stat callouts, CTAs
- Body: DM Sans regular/medium — body text, labels, form fields
- Scale: hero text-5xl font-bold, h2 text-3xl font-bold, label text-sm, body text-base

## Elevation & Depth
Cards use shadow-subtle (0 1px 4px 0.07 opacity); hero/elevated use shadow-elevated; flat sections use border-t for zone separation.

## Structural Zones

| Zone          | Background     | Border   | Treatment                       |
| ------------- | -------------- | -------- | ------------------------------- |
| Header        | bg-card        | border-b | Sticky, subtle shadow           |
| Hero          | bg-background  | —        | White, open, ample whitespace   |
| Quick Actions | bg-background  | —        | Green button grid, min-h-[44px] |
| How It Works  | bg-muted/30    | border-t | 3-step visual explainer         |
| Help Form     | bg-background  | —        | Centered container, form-field  |
| Trust         | bg-muted/30    | border-t | Badges, NABH/verified icons     |
| Emergency     | bg-destructive | —        | Full-width red urgency banner   |
| Results       | bg-background  | border-t | Hospital cards, grid layout     |
| Testimonials  | bg-background  | border-t | Avatar + quote grid             |
| Footer        | bg-card        | border-t | Disclaimer, contact links       |

## Component Patterns
- Buttons: rounded-xl, min-h-[44px], btn-primary/secondary/emergency, full-width mobile
- Cards: rounded-2xl, shadow-subtle, border-l-4 border-primary for hospitals
- Form fields: min-h-[44px], rounded-lg, bg-input, border-border, focus:ring-primary/20
- Touch targets: min-h-[44px] min-w-[44px] enforced globally

## Motion
- Entrance: animate-pulse-gentle (2s) on availability badges
- Hover: transition-smooth (0.3s cubic) on buttons, links, interactive elements
- Floating: animate-float (3s) on WhatsApp button (optional)
- Reduced motion respected: prefers-reduced-motion:reduce disables all animations

## Spacing
Hero/sections py-14 md:py-20; content max-w-5xl; form max-w-2xl; gap-6 cards, gap-4 form fields

## Constraints
- No login, zero friction for distressed tourists
- 44px minimum touch targets — accessibility-first for mobile
- Never use raw color classes — semantic tokens only (bg-primary, text-foreground, border-border)
- OKLCH contrast: foreground on background >0.7 L difference; foreground on primary >0.45 L difference
- Mobile-first: sm/md/lg breakpoints for responsive layout

## Signature Details
Medical green + blue OKLCH palette (not generic SaaS); left green border on trust cards; white/muted/red section rhythm; floating WhatsApp CTA; 44px touch enforcement for distressed users under stress.
