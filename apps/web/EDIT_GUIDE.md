# AIRO Essentials Website - Edit Guide

This guide explains how to edit different parts of the AIRO Essentials website. Even if you have no technical experience, follow these instructions to make changes.

---

## Table of Contents
1. [How to Edit Text & Content](#1-how-to-edit-text--content)
2. [How to Change Images](#2-how-to-change-images)
3. [How to Add/Edit Products](#3-how-to-addedit-products)
4. [How to Change Colors & Styling](#4-how-to-change-colors--styling)
5. [How to Edit Navigation Links](#5-how-to-edit-navigation-links)
6. [How to Change Buttons & Links](#6-how-to-change-buttons--links)
7. [How to Edit Pharmacy Page](#7-how-to-edit-pharmacy-page)
8. [How to Edit Clinic Page](#8-how-to-edit-clinic-page)
9. [How to Add New Pages](#9-how-to-add-new-pages)

---

## 1. How to Edit Text & Content

### Homepage - Hero Section
**File:** `apps/web/src/components/hero.tsx`

Look for these parts to edit:
```typescript
// Change main headline (around line 33)
<h1 className="font-display text-5xl font-medium...">
  Fresh groceries.
  <br />
  <span className="text-charcoal-muted">Integrated</span>
  <br />
  healthcare.
</h1>

// Change subheadline (around line 45)
<p className="mt-8 max-w-xl text-lg leading-relaxed text-charcoal-muted">
  Your neighborhood grocery store with pharmacy...
</p>

// Change button text (around line 56-68)
<a href="#grocery" className="...">
  Shop Groceries      {/* <-- CHANGE THIS */}
</a>
```

### Homepage - Brand Section
**File:** `apps/web/src/components/brand-positioning.tsx`

```typescript
// Change main statement (around line 43)
<h2 className="font-display text-4xl...">
  Food is the
  <br />
  <span className="text-olive">first medicine.</span>
</h2>

// Change description (around line 52)
<p className="mt-10 max-w-lg text-lg leading-relaxed text-charcoal-muted">
  At AIRO Essentials, we believe food and healthcare are inseparable...
</p>
```

---

## 2. How to Change Images

All images use URLs from the internet. To change an image, replace the URL.

### Hero Section Images
**File:** `apps/web/src/components/hero.tsx`

```typescript
// Find this section (around line 11-17)
const heroImages = [
  { src: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop', alt: 'Fresh organic vegetables' },
  // CHANGE THE URL ABOVE - use any image URL
  { src: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=400&h=400&fit=crop', alt: 'Premium supplements' },
  // ...
];
```

### How to Get New Image URLs:
1. Go to [Unsplash.com](https://unsplash.com)
2. Search for what you want (e.g., "organic vegetables")
3. Click on an image
4. Copy the URL from the browser address bar OR click "Copy" button
5. Replace in the code

**Important:** Add `?w=400&h=400&fit=crop` at the end of Unsplash URLs to resize them

### Ecosystem Grid Images
**File:** `apps/web/src/components/ecosystem-grid.tsx`

```typescript
// Find services array (around line 15-56)
const services: Service[] = [
  {
    icon: ShoppingBasket,
    title: 'Healthy Grocery',
    description: 'Organic produce...',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=600&fit=crop',  // <-- CHANGE THIS URL
    imageAlt: 'Fresh organic vegetables',
    // ...
  },
];
```

### Shop Page Product Images
**File:** `apps/web/src/lib/products.ts`

```typescript
// Find products array
export const products: Product[] = [
  {
    id: 'organic-banana',
    name: 'Organic Banana',
    // ...
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&h=600&fit=crop',  // <-- CHANGE THIS
    // ...
  },
];
```

---

## 3. How to Add/Edit Products

### Adding a New Product
**File:** `apps/web/src/lib/products.ts`

Scroll to the `products` array and add a new product:

```typescript
{
  id: 'your-product-id',        // Unique ID (no spaces)
  name: 'Product Name',           // What customers see
  description: 'Description of the product...',
  price: 199,                    // Price in rupees
  originalPrice: 299,            // Original price (optional - shows discount)
  image: 'https://...',          // Product image URL
  category: 'Fresh Produce',      // Category name
  categorySlug: 'fresh-produce', // Category URL slug (lowercase, hyphenated)
  inStock: true,                 // true or false
  unit: '1 kg',                  // How it's sold (e.g., "1 dozen", "500g")
  badges: ['Organic', 'Fresh'], // Tags shown on product
  origin: 'Kerala',             // Where it comes from (optional)
},
```

### Editing an Existing Product
Just find the product by name and change any field:

```typescript
// Example - change banana price
{
  id: 'organic-banana',
  name: 'Organic Banana',
  price: 45,        // CHANGE THIS NUMBER
  // ...
}
```

### Adding a New Category
**File:** `apps/web/src/lib/products.ts`

Find the `categories` array and add:

```typescript
export const categories: Category[] = [
  // ... existing categories ...
  {
    name: 'New Category Name',        // Display name
    slug: 'new-category-name',        // URL-friendly version
    icon: 'Package',                  // Icon name (Leaf, Milk, Pill, etc.)
    description: 'Description here',
    image: 'https://...',             // Category image
  },
];
```

### Available Icons
In the code, you can use these icons (imported from lucide-react):
- `Leaf` - For organic/nature
- `Milk` - For dairy
- `Beef` - For meat
- `Croissant` - For bakery
- `Package` - For pantry
- `CupSoda` - For beverages
- `Cookie` - For snacks
- `Pill` - For supplements
- `Pill`, `Stethoscope`, `Scan`, `ShoppingBasket`, `Sparkles`, `Laptop` - For services

---

## 4. How to Change Colors & Styling

### Changing Primary Colors
**File:** `apps/web/tailwind.config.ts`

```typescript
// Find the colors section
colors: {
  alabaster: "#FAF9F7",    // Main background color
  bone: "#F0EDE6",         // Secondary background
  stone: "#E8E4DC",         // Borders
  charcoal: "#1A1A1A",    // Main text
  "charcoal-muted": "#6B6B6B",  // Secondary text
  olive: "#5C6B58",        // Accent color (green)
  cream: "#FDFBF7",        // Additional
  sage: "#8B9A7D",        // Secondary accent
  "warm-gray": "#A8A29E",  // Tertiary
},
```

**How to change:**
1. Find the color you want to change
2. Replace the hex code (the 6 characters after #)
3. Use a color picker like [Adobe Color](https://color.adobe.com) to find new colors

### Changing Font Styles
**File:** `apps/web/tailwind.config.ts`

```typescript
fontSize: {
  'display-xl': ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
  // Change '4.5rem' to make headlines bigger/smaller
},
```

---

## 5. How to Edit Navigation Links

### Main Navigation
**File:** `apps/web/src/components/header.tsx`

```typescript
// Find navLinks array (around line 7-13)
const navLinks = [
  { name: 'Home', href: '/' },                    // <-- CHANGE NAME OR LINK
  { name: 'Shop', href: '/shop' },
  { name: 'Pharmacy', href: '/pharmacy' },
  { name: 'Clinic', href: '/clinic' },
  { name: 'About', href: '/#about' },
];
```

**How to:**
- Change `name` to change what's shown
- Change `href` to change where it goes
- Add new items by copying the format `{ name: 'New Page', href: '/new-page' }`
- Remove items by deleting that line

### Footer Links
**File:** `apps/web/src/components/footer.tsx`

```typescript
// Find footerLinks object (around line 7-26)
const footerLinks = {
  shop: [
    { name: 'All Products', href: '/shop' },
    // Add more links here...
  ],
  services: [
    { name: 'Pharmacy', href: '/pharmacy' },
    // Add more links here...
  ],
  company: [
    { name: 'About Us', href: '/about' },
    // Add more links here...
  ],
};
```

---

## 6. How to Change Buttons & Links

### Hero Buttons
**File:** `apps/web/src/components/hero.tsx`

```typescript
// Find the buttons (around line 56-69)
<a
  href="#grocery"           // <-- CHANGE WHERE IT GOES
  className="group inline-flex h-14 items-center justify-center gap-3 bg-charcoal px-8 text-sm font-semibold uppercase tracking-[0.15em] text-alabaster..."
>
  Shop Groceries             // <-- CHANGE TEXT
</a>
```

### CTA Button Styling
The button classes work like this:
- `bg-charcoal` - Background color (try `bg-olive`, `bg-bone`)
- `text-alabaster` - Text color
- `px-8` - Horizontal padding
- `py-4` - Vertical padding
- `rounded-full` - Rounded corners (try `rounded-lg`, `rounded-none`)

---

## 7. How to Edit Pharmacy Page

**File:** `apps/web/src/app/pharmacy/page.tsx`

### Change Hero Section
```typescript
// Around line 160-175
<h1 className="font-display text-4xl font-medium text-alabaster md:text-5xl">
  Pharmacy                    // <-- CHANGE TITLE
</h1>
<p className="mt-4 max-w-xl text-lg text-alabaster/70">
  Get your medicines delivered...  // <-- CHANGE DESCRIPTION
</p>
```

### Add/Edit Medicines
```typescript
// Find medicines array (around line 22-90)
const medicines = [
  {
    id: 'medicine-id',        // Unique ID
    name: 'Medicine Name',   // Display name
    description: 'What it treats',
    price: 30,               // Price
    category: 'Pain Relief', // Category
    inStock: true,           // Available?
    requiresPrescription: false, // Needs Rx?
    image: 'https://...',    // Image URL
  },
];
```

### Change Services
```typescript
// Find services array (around line 96-117)
const services = [
  {
    icon: FileText,
    title: 'Upload Prescription',   // <-- CHANGE TITLE
    description: 'Upload your prescription...',  // <-- CHANGE DESCRIPTION
  },
  // ... more services
];
```

---

## 8. How to Edit Clinic Page

**File:** `apps/web/src/app/clinic/page.tsx`

### Change Hero Section
```typescript
// Around line 155-175
<h1 className="font-display text-4xl font-medium text-alabaster md:text-5xl">
  Minute Clinic              // <-- CHANGE TITLE
</h1>
<p className="mt-4 max-w-xl text-lg text-alabaster/70">
  Quick consultations with certified doctors...  // <-- CHANGE DESCRIPTION
</p>
```

### Add/Edit Consultation Types
```typescript
// Find services array (around line 20-55)
const services = [
  {
    id: 'general',
    name: 'General Consultation',     // <-- SERVICE NAME
    description: 'Common illnesses...',  // <-- DESCRIPTION
    duration: '15-20 min',           // <-- HOW LONG
    price: 299,                      // <-- PRICE
    icon: Stethoscope,               // <-- ICON
  },
  // Add more services...
];
```

### Edit Doctor Profiles
```typescript
// Find doctors array (around line 60-80)
const doctors = [
  {
    name: 'Dr. Priya Sharma',        // <-- DOCTOR NAME
    specialty: 'General Physician',  // <-- SPECIALIZATION
    experience: '8 years',           // <-- YEARS EXPERIENCE
    image: 'https://...',            // <-- PHOTO URL
    rating: 4.9,                     // <-- RATING
    consults: 1250,                  // <-- NUMBER OF CONSULTATIONS
  },
];
```

### Edit Time Slots
```typescript
// Around line 135
const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM'];
// Add or remove time slots from this list
```

---

## 9. How to Add New Pages

### Step 1: Create the Page File
1. Go to `apps/web/src/app/`
2. Create a new folder (e.g., `about`)
3. Create `page.tsx` inside that folder

### Step 2: Add Basic Page Template
```typescript
'use client';

import dynamic from 'next/dynamic';

const Header = dynamic(() => import('@/components/header').then(mod => mod.Header), { ssr: false });
const Footer = dynamic(() => import('@/components/footer').then(mod => mod.Footer), { ssr: false });

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-alabaster pt-20">
        <div className="luxury-shell px-4 py-12 md:px-8 md:py-16">
          <h1 className="font-display text-4xl font-medium text-charcoal">
            About Us
          </h1>
        </div>
      </main>
      <Footer />
    </>
  );
}
```

### Step 3: Add Link to Navigation
**File:** `apps/web/src/components/header.tsx`

Add to navLinks:
```typescript
const navLinks = [
  // ... existing links
  { name: 'About', href: '/about' },  // <-- ADD THIS
];
```

---

## Quick Reference - File Locations

| What to Edit | File Path |
|-------------|-----------|
| Homepage hero text | `apps/web/src/components/hero.tsx` |
| Homepage brand text | `apps/web/src/components/brand-positioning.tsx` |
| Homepage services grid | `apps/web/src/components/ecosystem-grid.tsx` |
| Navigation menu | `apps/web/src/components/header.tsx` |
| Footer links | `apps/web/src/components/footer.tsx` |
| All products | `apps/web/src/lib/products.ts` |
| Product categories | `apps/web/src/lib/products.ts` |
| Cart functionality | `apps/web/src/lib/cart-context.tsx` |
| Colors & styling | `apps/web/tailwind.config.ts` |
| Shop page | `apps/web/src/app/shop/page.tsx` |
| Pharmacy page | `apps/web/src/app/pharmacy/page.tsx` |
| Clinic page | `apps/web/src/app/clinic/page.tsx` |

---

## Need Help?

If you need to make changes but aren't sure how:
1. Look for the section in this guide that matches what you want to change
2. Find the exact file path listed in the table above
3. Make the changes following the code examples

Remember: Always make a backup before changing files! Copy the original file content to another location first.