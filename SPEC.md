# Mondrian - Project Specification

A personal website where the homepage is an interactive Piet Mondrian-inspired composition. Colored tiles serve as navigation to different sections: law school notes (Obsidian vault), blog, about, and more.

---

## Architecture Overview

### Hybrid Approach: Astro + Quartz

```
┌─────────────────────────────────────────────────────────────┐
│                    Cloudflare Pages                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   ┌─────────────────────┐    ┌─────────────────────────┐   │
│   │      ASTRO          │    │        QUARTZ           │   │
│   │   Main Site         │    │     Notes Vault         │   │
│   │                     │    │                         │   │
│   │  /          (home)  │    │  /notes/*               │   │
│   │  /about             │    │  - Backlinks            │   │
│   │  /blog/*            │    │  - Graph View           │   │
│   │  /projects/*        │    │  - Wiki-style links     │   │
│   │                     │    │  - Search               │   │
│   └─────────────────────┘    └─────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Why this approach:**
- Astro provides full design control for the Mondrian homepage and custom pages
- Quartz provides battle-tested Obsidian features (backlinks, graph view, search) without reinventing the wheel
- Both generate static output, perfect for Cloudflare Pages
- Clear separation of concerns

---

## Design System

### Color Palette (Mondrian Primary)

```css
--mondrian-red:     #E53935;    /* Primary red */
--mondrian-blue:    #1E88E5;    /* Primary blue */
--mondrian-yellow:  #FDD835;    /* Primary yellow */
--mondrian-white:   #FAFAFA;    /* Off-white */
--mondrian-black:   #212121;    /* Grid lines & accents */
--mondrian-gray:    #424242;    /* Background/border */
```

### Grid Specifications

- **Line thickness:** 8-12px (thick black borders, true to Mondrian)
- **Grid gaps:** Consistent with line thickness
- **Tile proportions:** Asymmetric, following the reference image composition
- **Responsive behavior:** Grid reflows on mobile while maintaining aesthetic

### Typography

- **Headings:** Bold, geometric sans-serif (e.g., Space Grotesk, Bebas Neue, or Archivo Black)
- **Body:** Clean, readable sans-serif (e.g., Inter, IBM Plex Sans)
- **Monospace (code):** JetBrains Mono or Fira Code

---

## Homepage: The Mondrian Grid

### Layout Strategy

Using CSS Grid to recreate the reference image composition:

```
┌────────┬─────────┬─────────────┬───────────────┬────────┬─────┬─────────┐
│ white  │  white  │   YELLOW    │     BLUE      │ yellow │black│ yellow  │
├────────┤         ├─────────────┼───────────────┼────────┤     ├─────────┤
│        │         │             │     RED       │        │     │         │
│  RED   │         │   yellow    ├───────────────┤ white  ├─────┤  white  │
│        │         │             │    white      │        │black│         │
│        │         │             ├───────┬───────┼────────┴─────┼─────────┤
├────────┼─────────┼─────────────┼───────┤       │              │         │
│        │         │             │       │ white │    BLUE      │  white  │
│ yellow │  BLACK  │   white     │ BLUE  │       │              │         │
│        │         ├─────────────┼───────┼───────┼──────┬───────┼─────────┤
├────────┤         │   yellow    │       │ yellow│      │       │         │
│ white  │         ├─────────────┤  RED  ├───────┤white │ black │  white  │
│        │         │   white     │       │ white │      │       │         │
└────────┴─────────┴─────────────┴───────┴───────┴──────┴───────┴─────────┘
```

### Tile Navigation Mapping

Each colored tile becomes a navigation element:

| Tile Color | Section | Label |
|------------|---------|-------|
| Large Red | Notes | "Notes" or "Law School" |
| Large Blue (top) | About | "About" |
| Large Blue (bottom-right) | Projects | "Projects" |
| Large Yellow (top) | Blog | "Blog" |
| Red (middle) | Resume/CV | "Resume" |
| Yellow (bottom-left) | Contact | "Contact" |
| Black tiles | Easter eggs / external links | GitHub, LinkedIn, etc. |
| White tiles | Decorative (non-clickable) | — |

### Interaction Design

**Visible Labels:**
- Text appears on navigable tiles
- Labels use contrasting colors (white on red/blue, black on yellow)
- Subtle text shadow for readability

**Hover Effects:**
- Tile slightly elevates (box-shadow deepens)
- Background color shifts subtly (10% lighter/darker)
- Label scales up slightly (1.05x)
- Cursor changes to pointer

**Click/Transition Effects:**
- Tile expands to fill viewport
- Other tiles slide/fade out
- Page content fades in from the expanded tile
- Reverse animation when navigating back

**Animation Specifications:**
```css
--transition-fast:   150ms ease-out;
--transition-medium: 300ms ease-in-out;
--transition-slow:   500ms cubic-bezier(0.4, 0, 0.2, 1);
```

---

## Site Structure

### Astro Routes

```
/                       → Mondrian homepage
/about                  → About page
/blog                   → Blog index
/blog/[slug]            → Individual blog posts
/projects               → Projects showcase
/projects/[slug]        → Individual project pages
/resume                 → Resume/CV page
/contact                → Contact page
```

### Quartz Routes (at /notes)

```
/notes                  → Notes homepage / index
/notes/[...slug]        → Individual notes
/notes/tags             → Tag browser
/notes/graph            → Full graph view
```

---

## Content Structure

### Astro Content (src/content/)

```
src/content/
├── blog/
│   ├── post-1.md
│   └── post-2.md
├── projects/
│   ├── project-1.md
│   └── project-2.md
└── config.ts           (content collection schemas)
```

### Quartz Content (content/)

```
content/
├── index.md            (notes homepage)
├── Law School/
│   ├── Contracts/
│   │   ├── Consideration.md
│   │   └── Offer and Acceptance.md
│   ├── Torts/
│   └── Civil Procedure/
└── ...
```

---

## Project Structure

```
mondrian/
├── astro/                      # Astro main site
│   ├── src/
│   │   ├── components/
│   │   │   ├── MondrianGrid.astro
│   │   │   ├── Tile.astro
│   │   │   ├── Navigation.astro
│   │   │   └── PageTransition.astro
│   │   ├── layouts/
│   │   │   ├── BaseLayout.astro
│   │   │   └── PostLayout.astro
│   │   ├── pages/
│   │   │   ├── index.astro
│   │   │   ├── about.astro
│   │   │   ├── blog/
│   │   │   └── projects/
│   │   ├── content/
│   │   └── styles/
│   │       ├── global.css
│   │       ├── mondrian.css
│   │       └── transitions.css
│   ├── public/
│   │   └── fonts/
│   ├── astro.config.mjs
│   └── package.json
│
├── quartz/                     # Quartz notes site
│   ├── content/               # Obsidian vault goes here
│   ├── quartz.config.ts
│   ├── quartz.layout.ts
│   └── package.json
│
├── scripts/
│   └── build.sh               # Combined build script
│
├── SPEC.md
├── CLAUDE.md
└── Mondrian.png               # Reference image
```

---

## Build & Deployment

### Build Process

```bash
#!/bin/bash
# scripts/build.sh

# Build Astro site
cd astro && npm run build

# Build Quartz site
cd ../quartz && npx quartz build

# Combine outputs
mkdir -p ../dist
cp -r ../astro/dist/* ../dist/
cp -r ../quartz/public/* ../dist/notes/
```

### Cloudflare Pages Configuration

```toml
# wrangler.toml or Pages settings
[build]
command = "bash scripts/build.sh"
publish = "dist"

[build.environment]
NODE_VERSION = "20"
```

### Local Development

```bash
# Terminal 1: Astro dev server
cd astro && npm run dev          # localhost:4321

# Terminal 2: Quartz dev server
cd quartz && npx quartz build --serve   # localhost:8080
```

---

## Implementation Phases

### Phase 1: Foundation
- [ ] Initialize Astro project with TypeScript
- [ ] Set up project structure
- [ ] Configure CSS custom properties (design tokens)
- [ ] Create BaseLayout component
- [ ] Deploy empty shell to Cloudflare Pages

### Phase 2: Mondrian Homepage
- [ ] Build MondrianGrid component with CSS Grid
- [ ] Create Tile component with props for color, label, link
- [ ] Match reference image layout exactly
- [ ] Implement hover effects
- [ ] Add responsive breakpoints

### Phase 3: Page Transitions
- [ ] Implement View Transitions API (Astro built-in)
- [ ] Create tile-expand animation
- [ ] Add page entry/exit animations
- [ ] Test cross-browser compatibility

### Phase 4: Content Pages
- [ ] Create About page
- [ ] Set up blog with content collections
- [ ] Create blog index and post layouts
- [ ] Add Projects section
- [ ] Style all pages with Mondrian aesthetic continuity

### Phase 5: Quartz Integration
- [ ] Initialize Quartz in /quartz directory
- [ ] Configure Quartz theme to complement main site
- [ ] Set up navigation links between Astro and Quartz
- [ ] Import Obsidian vault content
- [ ] Test graph view and backlinks

### Phase 6: Polish & Launch
- [ ] Add SEO meta tags
- [ ] Implement Open Graph images
- [ ] Performance optimization (fonts, images)
- [ ] Accessibility audit (keyboard nav, ARIA)
- [ ] Final Cloudflare Pages deployment
- [ ] Custom domain configuration

---

## Technical Decisions

### Why Astro?
- First-class static site generation
- Content collections for type-safe Markdown
- Built-in View Transitions API
- Zero JS by default, add as needed
- Excellent build performance

### Why Quartz for Notes?
- Purpose-built for Obsidian vaults
- Backlinks work out of the box
- Interactive graph visualization included
- Full-text search
- Active development and community

### Why Cloudflare Pages?
- Global edge network (fast)
- Generous free tier
- Native support for monorepo builds
- Domain already configured

---

## Open Questions / Future Considerations

1. **Authentication for private notes?** Could use Cloudflare Access for gated content
2. **Search across both sites?** May need unified search solution later
3. **Dark mode?** Mondrian aesthetic is inherently light, but could invert colors
4. **Mobile navigation?** Grid may need hamburger menu fallback on very small screens
