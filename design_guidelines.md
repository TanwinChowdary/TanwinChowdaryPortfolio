# Design Guidelines: Computer Science Portfolio Website

## Design Approach
**Reference-Based Approach** inspired by modern developer portfolios (Linear, Vercel, GitHub) with a focus on clean typography, bold project showcases, and technical sophistication.

## Core Design Elements

### A. Color Palette
**Dark Mode Primary:**
- Background: 220 15% 8% (deep charcoal)
- Surface: 220 12% 12% (elevated surfaces)
- Primary: 210 100% 60% (electric blue)
- Text Primary: 220 10% 95%
- Text Secondary: 220 8% 65%

**Light Mode Primary:**
- Background: 220 20% 98%
- Surface: 0 0% 100%
- Primary: 210 90% 50%
- Text Primary: 220 15% 15%
- Text Secondary: 220 10% 45%

**Accent:** 280 85% 65% (vibrant purple) - use sparingly for highlights and CTAs

### B. Typography
- **Headings:** Inter (700-800 weight) - bold, modern sans-serif
- **Body:** Inter (400-500 weight) - clean readability
- **Code/Technical:** JetBrains Mono - for tech stack tags and code snippets
- **Scale:** text-5xl/6xl for hero, text-3xl/4xl for section headers, text-lg/xl for body

### C. Layout System
**Spacing Primitives:** Use Tailwind units of 4, 8, 12, 16, 20 (e.g., p-8, gap-12, mt-20)
- Section padding: py-20 desktop, py-12 mobile
- Component spacing: gap-8 to gap-16
- Max content width: max-w-7xl with px-6 padding

### D. Component Library

**Navigation:**
- Fixed top nav with glassmorphism effect (backdrop-blur-xl)
- Logo + navigation links + theme toggle + CTA
- Mobile: hamburger menu with slide-out panel

**Hero Section:**
- Large professional headshot or abstract tech-themed image on right
- Left-aligned content with gradient text on name/headline
- Animated typing effect for role description
- Dual CTAs: "View Projects" (primary) + "Download CV" (outline with blur background)
- Floating tech stack icons or particles animation (subtle)

**Project Showcase:**
- Bento-style grid layout (mix of 1-col and 2-col items)
- Each project card: large preview image, title, description, tech stack tags (pill-shaped with JetBrains Mono)
- Hover: subtle lift effect with glow border
- Categories filter tabs above grid

**Skills Section:**
- 3-column grid on desktop (Languages | Frameworks | Tools)
- Icon + label format with proficiency indicators (bars or dots)
- Grouped by category with subtle dividers

**About/Experience:**
- 2-column: timeline on left, description on right
- Timeline with connecting line and circular nodes
- Each entry: company/school, role, duration, key achievements

**Contact:**
- Centered layout with large heading
- Email as primary CTA button
- Social icons below (GitHub, LinkedIn, Twitter) with hover color transitions
- Simple, focused - no unnecessary form

**Footer:**
- Minimal: copyright + social links + "Built with [tech stack]"
- Single row, dark background variation

### E. Visual Enhancements
- **Animations:** Subtle fade-up on scroll for sections, smooth hover states on cards/buttons
- **Gradients:** Use on hero headline text (blue to purple), subtle on backgrounds
- **Effects:** Glassmorphism on nav, soft shadows on elevated cards
- **Icons:** Heroicons for UI, specific tech icons from Simple Icons/DevIcons for stack

## Images
**Hero Image:** Professional headshot or abstract geometric/tech-themed visualization (right side, 40% width). If headshot unavailable, use gradient mesh or 3D render.

**Project Previews:** 6-8 high-quality screenshots or mockups of projects. Each should be 16:9 aspect ratio, with consistent styling (browser frame or device mockup).

**No stock photos** - keep authentic to work

## Layout Strategy
- Asymmetric hero with content-left, image-right split
- Bento grid for projects (avoid uniform 3-column trap)
- Single-column timeline for experience
- Strategic whitespace - generous padding between sections
- 6-7 total sections: Nav → Hero → Projects → Skills → About → Contact → Footer