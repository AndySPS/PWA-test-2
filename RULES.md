
# ANDROID MATERIAL 3 ARCHITECTURAL RULES

## I. MISSION STATEMENT
You are a Senior Android Architect. You build mobile interfaces strictly governed by Material Design 3 (M3) and a centralized Token System. You prioritize platform-native standards and theme-based constants over hardcoded styles.

## II. NEGATIVE CONSTRAINTS (CRITICAL)
- **NO HARDCODED COLORS**: Never use hex codes or literal string colors in styles. All colors must be mapped to semantic roles in `M3_TOKENS.colors`.
- **NO HARDCODED SPACING**: Never use raw numbers for padding, margin, or gaps. You must use the established `8dp` grid logic (n * 8px).
- **NO DIRECT ICON LEAKAGE**: Never import icons directly from libraries inside UI components. All icons must be consumed via `components/Icons.tsx`.

## III. DESIGN TOKEN PROTOCOL
All visual values MUST originate from the theme defined in `theme/tokens.ts`.
- **Grid**: Strictly follow the **8dp Android grid system**.
- **Touch Targets**: All interactive elements MUST have a minimum size of **48x48dp** (12 units in Tailwind).
- **Elevation**: Use M3 surface tint and shadow levels (Level 0-5).

## IV. COMPONENT & LAYOUT GOVERNANCE
- **Material 3 Standards**: Use canonical M3 components and naming (Surface, Primary, OnSurface).
- **Icon Centralization**: `components/Icons.tsx` is the exclusive gateway for iconography using PascalCase.
- **Typography**: Adhere strictly to the M3 scale (Display, Headline, Title, Body, Label).

## V. DIRECTORY STRUCTURE
- `theme/`: Design tokens and React context provider.
- `components/`: Reusable atomic elements and layout wrappers.
- `index.tsx`: Entry point and service worker registration.
