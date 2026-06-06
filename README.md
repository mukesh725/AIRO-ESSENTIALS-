# AIRO Essentials

Premium luxury healthcare and grocery website built with Next.js 14, Tailwind CSS, and Framer Motion.

## 🌐 Live Pages

- **Homepage:** `http://localhost:3000`
- **Shop:** `http://localhost:3000/shop`
- **Pharmacy:** `http://localhost:3000/pharmacy`
- **Clinic:** `http://localhost:3000/clinic`

## 🚀 Quick Start

```bash
cd apps/web
pnpm dev
```

## 📁 Project Structure

```
apps/web/src/
├── app/                    # Next.js pages
│   ├── page.tsx           # Homepage
│   ├── shop/              # Shop pages
│   │   ├── page.tsx       # Product listing
│   │   └── [id]/page.tsx  # Product detail
│   ├── pharmacy/          # Pharmacy page
│   └── clinic/            # Minute clinic page
├── components/            # Reusable UI components
│   ├── header.tsx         # Navigation
│   ├── footer.tsx         # Footer
│   ├── hero.tsx          # Homepage hero
│   └── ...                # More components
└── lib/                   # Utilities & data
    ├── products.ts       # All products & categories
    └── cart-context.tsx  # Shopping cart
```

## ✏️ How to Edit the Website

**Complete editing guide:** See [EDIT_GUIDE.md](apps/web/EDIT_GUIDE.md)

This guide covers:
- How to change text & content
- How to change images
- How to add/edit products
- How to change colors
- How to edit navigation
- How to modify buttons
- How to add new pages

## 🎨 Design System

- **Colors:** Warm off-white (#FAF9F7), charcoal (#1A1A1A), olive (#5C6B58)
- **Fonts:** Manrope (body), Inter (display)
- **Style:** Minimal, luxury, editorial

## Available Icons

From lucide-react:
- Leaf, Milk, Beef, Croissant, Package, CupSoda, Cookie, Pill
- Pill, Stethoscope, Scan, ShoppingBasket, Sparkles, Laptop
- And many more...

## Commands

```bash
pnpm dev      # Start development server
pnpm build   # Build for production
pnpm lint    # Lint code
```

## License

Private - AIRO Essentials