# DGM Website Design Guidelines

## Design Approach
**System-Based Approach**: Institutional government website requiring clarity, accessibility, and trust. Drawing from Material Design principles for institutional credibility while maintaining modern web standards.

## Core Design Elements

### Typography
**Font Families** (Google Fonts CDN):
- Headings: Inter (weights: 600, 700)
- Body: Inter (weights: 400, 500)
- Fallback: system-ui, sans-serif

**Hierarchy**:
- Hero Title: text-4xl md:text-5xl lg:text-6xl font-bold
- Section Headings: text-3xl md:text-4xl font-semibold
- Subsections: text-xl md:text-2xl font-semibold
- Body: text-base md:text-lg
- Small Text: text-sm

### Color System
```
Primary: #3774b6
Primary Dark: #1f4f8b
Background: #f6f8fb
Text: #1b1f24
Muted Text: #5b6675
Success: #16a34a
Warning: #f59e0b
Error: #dc2626
White: #ffffff
```

### Layout System
**Spacing**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Section padding: py-16 md:py-24
- Container: max-w-7xl mx-auto px-4 md:px-6
- Card spacing: gap-6 md:gap-8
- Component margins: mb-6 md:mb-8

### Component Library

**Navigation**:
- Fixed header with transparent-to-solid on scroll
- Logo left, menu items right
- Mobile: Hamburger menu
- Active state: border-b-2 border-primary

**Buttons**:
- Primary: bg-primary hover:bg-primary-dark, rounded-lg px-6 py-3
- Secondary: border-2 border-primary text-primary hover:bg-primary hover:text-white
- Ghost (on images): backdrop-blur-lg bg-white/20 hover:bg-white/30

**Cards**:
- Rounded corners: rounded-xl
- Shadow: shadow-md hover:shadow-xl transition
- Padding: p-6 md:p-8
- Border: subtle border border-gray-200

**Forms**:
- Input fields: rounded-lg border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20
- Labels: text-sm font-medium text-gray-700 mb-2
- Error states: border-error text-error

**Icons**: Lucide React (outline style, stroke-width: 2)

### Page-Specific Designs

**Homepage**:
- Hero: Full-width with DGM building/flag background image, overlay gradient (from black/60% to transparent), centered content with blurred-background CTAs
- "Notre Rôle": 2-column layout (lg:grid-cols-2) with icon
- President Section: Centered quote card with photo, elegant typography
- Latest Articles: 3-column grid (md:grid-cols-2 lg:grid-cols-3)
- Devise Section: 3-column grid explaining motto elements
- Form CTA: Centered with prominent button

**About Page**:
- Introduction: max-w-4xl centered, generous line-height
- Missions: Icon + title + description cards in 2-column grid
- Organization: Structured lists with indentation

**Services Page**:
- 2×2 grid of service cards (md:grid-cols-2)
- Each card: Icon, title, description, "Learn more" link
- Categories: Visa, Séjour, Contrôle, Documents

**News/Articles**:
- Grid layout with filters at top
- Category pills (rounded-full)
- Pagination at bottom
- Card format: image, date, title, excerpt

**Contact**:
- 2-column: Form left (lg:w-2/3), Contact info right (lg:w-1/3)
- Map embed (optional)
- Form validation with inline error messages

**Footer**:
- 3-column layout: About snippet | Quick links | Contact info
- Social icons
- Legal links row at bottom

### Images
**Required Images**:
1. **Hero Background** (Homepage): DGM headquarters building or RDC flag/landmark - professional, inspiring (1920×1080 min)
2. **President Photo** (Homepage): Official portrait of Félix Tshisekedi - formal, dignified (600×600)
3. **Article Thumbnails**: Generic institutional images or news photos (800×600)
4. **Service Icons**: Use Lucide icons instead of images

### Accessibility
- ARIA labels on all interactive elements
- Focus states: ring-2 ring-primary ring-offset-2
- Color contrast ratio ≥4.5:1
- Keyboard navigation support
- Form labels properly associated

### Responsive Breakpoints
- Mobile: base (< 768px)
- Tablet: md (768px+)
- Desktop: lg (1024px+)
- Wide: xl (1280px+)

### Animation (Minimal)
- Page transitions: fade-in on load
- Hover states: scale-105 or shadow transitions
- Scroll reveal: subtle fade-up for cards (intersection observer)
- Duration: 200-300ms

This institutional design prioritizes **credibility, clarity, and accessibility** while maintaining modern web aesthetics suitable for a government migration authority.