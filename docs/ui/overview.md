# UI Overview

The UI for Aether Studio should feel like premium enterprise software. It should communicate structure, confidence, and calm rather than spectacle or AI theater.

## UI Philosophy
- Professional and minimal.
- High information density without feeling crowded.
- Strong hierarchy and predictable navigation.
- Data-rich surfaces that are easy to scan.
- Visual restraint with purposeful use of color.

## Visual Direction
Inspired by Stripe, Linear, Vercel, GitHub Enterprise, Notion, Retool, and Atlassian.

Avoid:
- Neon styling.
- Glassmorphism.
- Futuristic gradients.
- Robot imagery.
- Consumer-chatbot aesthetics.

## Component Language
- Cards and panels should communicate layered structure.
- Tables and metrics should be optimized for scanning.
- Navigation should be stable and obvious.
- Status should be conveyed with labels, icons, and color.

## Mermaid: Layout Concept
```mermaid
flowchart LR
  NAV[Sidebar Navigation] --> SHELL[Top Bar + Content Shell]
  SHELL --> METRICS[Metrics / Summary Cards]
  SHELL --> TABLES[Operational Tables]
  SHELL --> DETAILS[Detail Panels / Timelines]
```

## UI Documentation Requirements
Any UI milestone should document:
- Layout intent.
- Component hierarchy.
- Typography and color usage.
- Responsive behavior.
- Accessibility assumptions.

## Milestone 1 Foundation Notes
- The visual system is encoded as tokens and shell primitives rather than feature-specific screens.
- Navigation, empty states, loading states, and stat cards are reusable across future product areas.
- The UI direction is premium enterprise software with restrained motion and calm surfaces.

## Milestone 2 Notes
- The workspace chrome now includes a profile menu, workspace switcher, notification center, and command palette.
- Auth entry points use a focused enterprise presentation rather than a generic login form.
- Placeholder surfaces should remain calm and functional, not decorative.