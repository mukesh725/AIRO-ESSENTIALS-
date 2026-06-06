# AIRO Essentials - Premium Luxury Healthcare Website Specification

## Project Overview
- **Project Name**: AIRO Essentials - "The Apple Store of Modern Healthcare"
- **Type**: Luxury wellness ecosystem homepage
- **Core Functionality**: A premium, editorial-style website positioning AIRO Essentials as next-generation "Health Hub" integrating pharmacy, diagnostics, minute clinic, wellness, healthy groceries, functional nutrition, and digital health
- **Target Users**: Health-conscious professionals seeking premium, integrated wellness experiences

---

## Visual & Rendering Specification

### Design Philosophy
Inspired by: Erewhon, Apple, Aesop, Notion, Arc Browser, Linear, Tesla product pages
- Ultra minimal luxury aesthetic
- Editorial typography with oversized headlines
- Generous asymmetric whitespace
- Cinematic scrolling experiences
- Soft, elegant motion language

### Color Palette
```
--color-alabaster: #FAF9F7 (warm off-white background)
--color-bone: #F0EDE6 (soft beige)
--color-stone: #E8E4DC (muted stone gray accents)
--color-charcoal: #1A1A1A (primary text)
--color-charcoal-muted: #6B6B6B (secondary text)
--color-olive: #5C6B58 (muted olive accent)
--color-cream: #FDFBF7 (warm cream)
--color-sage: #8B9A7D (subtle sage)
--color-warm-gray: #A8A29E (warm gray)
```

### Typography System
Primary: Neue Montreal / General Sans (sans-serif)
Display: Custom editorial headers
Scale:
- Hero: 80px-120px (desktop), 40px-60px (mobile)
- Section headers: 48px-72px
- Body: 16px-20px
- Caption: 12px-14px
- Letter-spacing: 0.02em - 0.2em (tracking for elegance)

### Spacing System
- Section padding: 120px-180px vertical (desktop), 80px (mobile)
- Grid gaps: 24px-48px
- Card padding: 32px-48px
- Generous whitespace ratio: 40% content, 60% space

---

## Page Structure

### 1. Navigation
- Sticky header with blur backdrop
- Logo (AIRO Essentials wordmark)
- Navigation links: Health Hub, Pharmacy, Clinic, Wellness, About
- Minimal CTA button
- Mobile: Floating bottom navigation or hamburger

### 2. Hero Section
- Full viewport height
- Large headline: "Healthcare, Embedded in Everyday Life."
- Subheadline: "AIRO Essentials combines nutrition, pharmacy, diagnostics, clinics, and digital health into one seamless ecosystem."
- Two CTA buttons: "Explore Essentials" | "Visit Health Hub"
- Background: Abstract luxury wellness environment (ambient gradient/gradient mesh)
- Subtle parallax on scroll

### 3. Brand Positioning Section
- Editorial split layout
- Large statement: "Food is no longer separate from healthcare."
- Supporting narrative about organic foods, functional nutrition, diagnostics integration, personalized wellness, preventive healthcare
- Elegant hover animations on interactive elements

### 4. Ecosystem Grid (Bento Layout)
Six premium cards showcasing:
- Pharmacy
- Minute Clinic
- Diagnostics
- Healthy Grocery
- Wellness Retail
- Digital Health

Each card features:
- Minimal iconography
- Subtle glassmorphism effect
- Premium hover animations (scale, glow)
- Tactile, elevated feel

### 5. Experience Section
Cinematic scrolling narrative:
- Customer shops healthy groceries
- Diagnostics provide insights
- AI recommendations personalize nutrition
- Integrated care ecosystem improves health
- Feel: Luxury product launch page

### 6. Metrics Section
Minimal typography-heavy statistics:
- Daily customer engagement: "12,000+"
- Integrated healthcare ecosystem: "6 services"
- Preventive care model: "85% prevention rate"
- Personalized nutrition: "AI-powered"
- Scalable multi-location: "50+ locations"

Animated counters on scroll reveal

### 7. Footer
- Minimal four-column layout
- Brand story, Services, Company, Connect
- Newsletter signup
- Social links
- Copyright

---

## Motion & Animation Specification

### Animation Principles
- Subtle, elegant, premium feel
- Slow and intentional (400ms-800ms durations)
- Avoid flashy/tech-bro aesthetics

### Animation Types
1. **Fade Reveals**: Staggered text and image reveals on scroll
2. **Parallax**: Subtle depth on hero and images
3. **Hover Effects**: Soft scale, glow, color transitions
4. **Counter Animation**: Numbers animate up on scroll
5. **Smooth Scroll**: Lenis smooth scroll integration
6. **Section Transitions**: Cinematic fade between sections

### Animation Libraries
- Framer Motion (primary animations)
- Lenis (smooth scroll)
- CSS transitions for hover states

---

## Technical Specification

### Tech Stack
- Next.js 14 (App Router)
- Tailwind CSS
- Framer Motion
- Lenis Smooth Scroll
- TypeScript

### Component Architecture
```
/src
  /app
    layout.tsx (providers, fonts, metadata)
    page.tsx (main homepage)
    globals.css (global styles)
  /components
    /ui (reusable UI components)
      Button.tsx
      Card.tsx
      Container.tsx
    /layout
      Header.tsx
      Footer.tsx
      SmoothScroll.tsx
    /sections
      Hero.tsx
      BrandPositioning.tsx
      EcosystemGrid.tsx
      ExperienceSection.tsx
      MetricsSection.tsx
    /animations
      FadeIn.tsx
      StaggerText.tsx
      Parallax.tsx
      Counter.tsx
  /lib
    data.ts (content data)
    utils.ts (helper functions)
```

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Performance Requirements
- Lazy loading for images
- Optimized font loading (next/font)
- Minimal JavaScript bundle
- Accessibility: ARIA labels, keyboard navigation

---

## Content Specification

### Navigation Items
- Health Hub
- Pharmacy
- Clinic
- Wellness
- Digital Health
- About

### Hero CTAs
- Primary: "Explore Essentials" → /essentials
- Secondary: "Visit Health Hub" → /health-hub

### Ecosystem Services
1. **Pharmacy**: "Prescription management, medication delivery, health consultations"
2. **Minute Clinic**: "Quick consultations, health checks, minor treatments"
3. **Diagnostics**: "Lab tests, health screenings, preventive diagnostics"
4. **Healthy Grocery**: "Organic produce, functional foods, wellness nutrition"
5. **Wellness Retail**: "Premium wellness products, supplements, self-care"
6. **Digital Health**: "Telehealth, health records, AI recommendations"

### Brand Statement
"Food is no longer separate from healthcare. At AIRO Essentials, we've unified nutrition, medicine, diagnostics, and wellness into one seamless ecosystem—making healthy living as natural as everyday life."

---

## Acceptance Criteria

1. ✅ Hero section displays with full viewport, elegant typography, two CTAs
2. ✅ Brand positioning section with split editorial layout and statement
3. ✅ Ecosystem grid with 6 animated cards and glassmorphism effect
4. ✅ Experience section with cinematic scrolling narrative
5. ✅ Metrics section with animated counters on scroll
6. ✅ Smooth scroll integration via Lenis
7. ✅ Fully responsive (mobile, tablet, desktop)
8. ✅ Sticky navigation with blur backdrop
9. ✅ All animations are subtle and premium (no flashy effects)
10. ✅ Color palette matches warm off-white, cream, olive accents
11. ✅ Typography is elegant sans-serif with proper hierarchy
12. ✅ Footer with minimal four-column layout

---

## Asset Guidelines

### Images
- Use placeholder gradient backgrounds or abstract wellness imagery
- If using photos: high-quality, lifestyle/wellness focused, NOT medical/stock
- Implement lazy loading with blur placeholder

### Icons
- Minimal line icons (Lucide React)
- Consistent stroke width: 1.5-2px
- Monochrome or subtle accent colors