# AIRO Essentials - File Structure Guide

This guide explains how the website is built and why the files are organized this way.

---

## 🏗️ Overall Structure

```
apps/web/src/
├── app/           # All pages (what you see in browser)
├── components/    # Reusable parts (buttons, headers, sections)
├── lib/           # Data & content (text, products, settings)
├── modules/       # Business logic (retail, clinical)
└── styles/        # CSS styles
```

---

## 📄 app/ - All Pages

Think of this folder as the "menu" - it decides what page shows up when you visit a URL.

| File/Folder | URL | What It Is |
|-------------|-----|------------|
| `app/page.tsx` | `/` | Homepage |
| `app/shop/page.tsx` | `/shop` | Shop/Grocery page |
| `app/shop/[id]/page.tsx` | `/shop/anything` | Product detail page |
| `app/pharmacy/page.tsx` | `/pharmacy` | Pharmacy page |
| `app/clinic/page.tsx` | `/clinic` | Minute Clinic page |

**How it works:** Next.js automatically creates pages based on the folder names. The `page.tsx` file inside each folder becomes that page.

---

## 🧩 components/ - Reusable Parts

These are like LEGO blocks - they can be used on any page.

| Component | What It Does |
|-----------|--------------|
| `header.tsx` | Top navigation bar with logo and menu |
| `footer.tsx` | Bottom section with links |
| `hero.tsx` | Big top section with headline |
| `brand-positioning.tsx` | Philosophy/About section |
| `ecosystem-grid.tsx` | 6 service cards (grocery, pharmacy, etc.) |
| `experience-section.tsx` | How it works / journey |
| `metrics-section.tsx` | Statistics numbers |
| `cart-drawer.tsx` | Shopping cart popup |
| `smooth-scroll.tsx` | Smooth scrolling effect |

**How it works:** Each component is a piece of the page. The `page.tsx` files import and combine these components together.

---

## 📦 lib/ - Data & Content

This is where you make all your edits! Each file contains all the text, images, and settings for a specific page.

| File | What You Can Edit |
|------|-------------------|
| `homepage-content.ts` | Homepage: hero text, images, buttons, features, stats |
| `shop-content.ts` | Shop page: all 28 products, 8 categories |
| `pharmacy-content.ts` | Pharmacy: medicines, services, upload section |
| `clinic-content.ts` | Clinic: doctors, consultations, time slots |
| `products.ts` | Legacy products data (used by shop) |
| `cart-context.tsx` | Shopping cart logic (don't edit unless you know code) |

---

## 🔗 How The Pieces Connect

### Example: Homepage Flow

```
User visits: http://localhost:3000
        │
        ▼
app/page.tsx (Homepage)
        │
        ├── imports Header from components/header.tsx
        ├── imports Hero from components/hero.tsx
        │       └── imports content from lib/homepage-content.ts
        ├── imports BrandPositioning from components/brand-positioning.tsx
        │       └── imports content from lib/homepage-content.ts
        ├── imports EcosystemGrid from components/ecosystem-grid.tsx
        │       └── imports content from lib/homepage-content.ts
        ├── imports MetricsSection from components/metrics-section.tsx
        │       └── imports content from lib/homepage-content.ts
        └── imports Footer from components/footer.tsx
                └── imports content from lib/homepage-content.ts
```

### Example: Shop Page Flow

```
User visits: http://localhost:3000/shop
        │
        ▼
app/shop/page.tsx (Shop page)
        │
        ├── imports Header from components/header.tsx
        ├── imports shopProducts from lib/shop-content.ts
        ├── imports shopCategories from lib/shop-content.ts
        └── imports Footer from components/footer.tsx
```

---

## ✏️ How To Edit - Step By Step

### 1. Find The Right Content File

| What you want to change | Open this file |
|------------------------|----------------|
| Homepage headline, buttons, images | `lib/homepage-content.ts` |
| Shop products or categories | `lib/shop-content.ts` |
| Pharmacy medicines | `lib/pharmacy-content.ts` |
| Clinic doctors or consultations | `lib/clinic-content.ts` |
| Navigation menu links | `components/header.tsx` |
| Footer links | `components/footer.tsx` |

### 2. Find The Value You Want To Change

All editable values look like this:

```typescript
// Text values
title: "Pharmacy"

// Numbers
price: 299

// Links
link: "/shop"

// Images
image: "https://..."

// True/False (on/off)
inStock: true
```

### 3. Make The Change

Simply change the value inside the quotes (or the number):

```typescript
// BEFORE
title: "Pharmacy"

// AFTER
title: "Medical Store"
```

```typescript
// BEFORE
price: 299

// AFTER
price: 249
```

### 4. Save & Refresh

Save the file, then refresh your browser to see the changes!

---

## 🔧 Technical Files (Don't Edit Unless You Know Code)

| File | Purpose |
|------|---------|
| `tailwind.config.ts` | Colors, fonts, spacing (design system) |
| `globals.css` | Global styles |
| `layout.tsx` | Main app layout wrapper |
| `cart-context.tsx` | Shopping cart logic |
| `products.ts` | Original products data |

---

## ➕ How To Add New Things

### Add a New Product
Open `lib/shop-content.ts`, find `shopProducts` array, add:

```typescript
{
  id: "new-product-id",
  name: "New Product Name",
  description: "Description here",
  price: 199,
  image: "https://image-url.jpg",
  category: "Category Name",
  categorySlug: "category-slug",
  inStock: true,
  unit: "1 piece",
}
```

### Add a New Page
1. Create folder in `app/` (e.g., `app/about/`)
2. Create `page.tsx` inside
3. Add content following other page patterns

### Add a New Service Card
Open `lib/homepage-content.ts`, find `ecosystemSection.services`, add:

```typescript
{
  icon: "IconName",
  title: "Service Name",
  description: "What it does",
  image: "https://image-url.jpg",
  imageAlt: "Description",
}
```

---

## 📁 Complete File List

```
apps/web/src/
├── app/
│   ├── page.tsx              # Homepage
│   ├── layout.tsx            # Main layout wrapper
│   ├── globals.css           # Global styles
│   ├── shop/
│   │   ├── page.tsx          # Shop page
│   │   └── [id]/page.tsx     # Product detail
│   ├── pharmacy/page.tsx     # Pharmacy page
│   └── clinic/page.tsx      # Clinic page
│
├── components/
│   ├── header.tsx           # Navigation
│   ├── footer.tsx           # Footer
│   ├── hero.tsx             # Hero section
│   ├── brand-positioning.tsx # Brand section
│   ├── ecosystem-grid.tsx   # 6 service cards
│   ├── experience-section.tsx # Journey section
│   ├── metrics-section.tsx  # Stats section
│   ├── cart-drawer.tsx      # Cart popup
│   ├── smooth-scroll.tsx    # Smooth scroll
│   └── site-header.tsx      # Alternative header
│
├── lib/
│   ├── homepage-content.ts  # Homepage editable content
│   ├── shop-content.ts      # Shop editable content
│   ├── pharmacy-content.ts # Pharmacy editable content
│   ├── clinic-content.ts   # Clinic editable content
│   ├── products.ts          # Products data
│   └── cart-context.tsx    # Cart logic
│
└── tailwind.config.ts       # Design system config
```

---

## ❓ Quick FAQ

**Q: Can I change images?**
A: Yes! Find the `image:` field in any content file and replace the URL.

**Q: Can I add new products?**
A: Yes! Copy the format in `shop-content.ts` and add to the array.

**Q: Can I change colors?**
A: Yes! Open `tailwind.config.ts` and change the hex color codes.

**Q: What if I break something?**
A: Just undo your changes - all files are text and can be reverted!

---

## 🎯 Summary

- **Edit content** in `lib/` files - no code needed
- **Edit structure** in `components/` - needs code knowledge
- **Edit design** in `tailwind.config.ts` - needs code knowledge
- **Add pages** by creating new folders in `app/`

For detailed editing instructions, see `EDIT_GUIDE.md`