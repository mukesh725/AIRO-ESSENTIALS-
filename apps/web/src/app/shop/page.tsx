'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, ChevronDown, Leaf, Milk, Beef, Croissant, Package, CupSoda, Cookie, Pill, ArrowRight } from 'lucide-react';
import { categories, products, Product } from '@/lib/products';
import { useCart } from '@/lib/cart-context';
import dynamic from 'next/dynamic';

const Header = dynamic(() => import('@/components/header').then(mod => mod.Header), { ssr: false });
const Footer = dynamic(() => import('@/components/footer').then(mod => mod.Footer), { ssr: false });

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Leaf,
  Milk,
  Beef,
  Croissant,
  Package,
  CupSoda,
  Cookie,
  Pill,
};

/*
  ========================================
  SHOP PAGE COMPONENTS
  ========================================
  1. Header - Navigation bar with cart
  2. Page Title - Breadcrumb and heading
  3. Sidebar - Category filters
  4. Product Grid - Product cards
  5. Footer - Links
*/

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative overflow-hidden rounded-2xl border border-stone/30 bg-alabaster transition-all duration-400 hover:border-stone hover:shadow-quiet"
    >
      {/* PRODUCT IMAGE */}
      <Link href={`/shop/${product.id}`}>
        <div className="relative aspect-square overflow-hidden bg-bone/30">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            unoptimized
          />
          {/* BADGES */}
          {product.badges && (
            <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
              {product.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full bg-alabaster/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-charcoal backdrop-blur-sm"
                >
                  {badge}
                </span>
              ))}
            </div>
          )}
          {/* DISCOUNT TAG */}
          {product.originalPrice && (
            <span className="absolute right-3 top-3 rounded-full bg-red-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-alabaster">
              {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
            </span>
          )}
        </div>
      </Link>

      {/* PRODUCT INFO */}
      <div className="p-4">
        <Link href={`/shop/${product.id}`}>
          <p className="text-xs font-medium uppercase tracking-wider text-olive">
            {product.category}
          </p>
          <h3 className="mt-1 font-display text-lg font-medium text-charcoal line-clamp-1">
            {product.name}
          </h3>
          <p className="mt-1 text-xs text-charcoal-muted">{product.unit}</p>
        </Link>

        {/* PRICE AND ADD BUTTON */}
        <div className="mt-3 flex items-center justify-between">
          <div>
            <span className="font-display text-xl font-semibold text-charcoal">
              ₹{product.price}
            </span>
            {product.originalPrice && (
              <span className="ml-2 text-sm text-charcoal-muted line-through">
                ₹{product.originalPrice}
              </span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              addItem(product);
            }}
            className="rounded-full bg-charcoal px-4 py-2 text-xs font-semibold uppercase tracking-wider text-alabaster transition-all duration-300 hover:bg-olive"
          >
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function ShopPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      searchQuery === '' ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      !selectedCategory || product.categorySlug === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const selectedCat = selectedCategory ? categories.find(c => c.slug === selectedCategory) : null;

  return (
    <>
      {/* HEADER */}
      <Header />

      <main className="min-h-screen bg-alabaster pt-20">
        <div className="luxury-shell px-4 py-8 md:px-8 md:py-12">
          {/* PAGE TITLE SECTION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* BREADCRUMB */}
            <div className="flex items-center gap-2 text-sm text-charcoal-muted">
              <Link href="/" className="hover:text-charcoal">Home</Link>
              <span>/</span>
              <span className="text-charcoal">Shop</span>
            </div>

            {/* HEADLINE */}
            <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <h1 className="font-display text-4xl font-medium text-charcoal md:text-5xl">
                  {selectedCat ? selectedCat.name : 'Shop All'}
                </h1>
                <p className="mt-3 max-w-xl text-lg text-charcoal-muted">
                  {selectedCat ? selectedCat.description : 'Browse our curated selection of fresh groceries, organic produce, and wellness products.'}
                </p>
              </div>
              <div className="text-sm text-charcoal-muted">
                <span className="font-semibold text-charcoal">{filteredProducts.length}</span> products found
              </div>
            </div>
          </motion.div>

          {/* MAIN CONTENT - SIDEBAR + GRID */}
          <div className="mt-10 flex flex-col gap-6 lg:flex-row">
            {/* SIDEBAR - FILTERS */}
            <div className="lg:w-72 shrink-0">
              <div className="sticky top-24 space-y-8">
                {/* SEARCH INPUT */}
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal-muted" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-2xl border border-stone/30 bg-alabaster py-3 pl-12 pr-4 text-sm text-charcoal placeholder:text-charcoal-muted focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                  />
                </div>

                {/* CATEGORY FILTERS */}
                <div>
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-charcoal">
                    Categories
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedCategory(null)}
                      className={`flex w-full items-center justify-between rounded-xl p-3 text-left transition-all ${
                        !selectedCategory
                          ? 'bg-charcoal text-alabaster'
                          : 'bg-bone/30 text-charcoal-muted hover:bg-bone/50'
                      }`}
                    >
                      <span className="text-sm font-medium">All Products</span>
                      <span className="text-xs opacity-70">{products.length}</span>
                    </button>
                    {categories.map((category) => {
                      const Icon = iconMap[category.icon] || Package;
                      const count = products.filter(p => p.categorySlug === category.slug).length;
                      return (
                        <button
                          key={category.slug}
                          onClick={() => setSelectedCategory(category.slug)}
                          className={`flex w-full items-center justify-between rounded-xl p-3 text-left transition-all ${
                            selectedCategory === category.slug
                              ? 'bg-charcoal text-alabaster'
                              : 'bg-bone/30 text-charcoal-muted hover:bg-bone/50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Icon className="h-4 w-4" />
                            <span className="text-sm font-medium">{category.name}</span>
                          </div>
                          <span className="text-xs opacity-70">{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* CLEAR FILTER BUTTON */}
                {selectedCategory && (
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="flex items-center gap-2 text-sm text-olive hover:underline"
                  >
                    <ArrowRight className="h-4 w-4 rotate-180" />
                    Clear filter
                  </button>
                )}
              </div>
            </div>

            {/* PRODUCT GRID */}
            <div className="flex-1">
              {/* CATEGORY BANNER (when filtered) */}
              {selectedCategory && (
                <div className="mb-6 overflow-x-auto pb-2">
                  <div className="flex gap-2">
                    {categories
                      .filter(c => c.slug === selectedCategory)
                      .map((category) => {
                        const Icon = iconMap[category.icon] || Package;
                        return (
                          <div
                            key={category.slug}
                            className="relative w-48 shrink-0 overflow-hidden rounded-2xl"
                          >
                            <Image
                              src={category.image}
                              alt={category.name}
                              width={200}
                              height={120}
                              className="h-28 w-full object-cover"
                              unoptimized
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />
                            <div className="absolute bottom-3 left-3 right-3">
                              <div className="flex items-center gap-2">
                                <Icon className="h-4 w-4 text-alabaster" />
                                <span className="text-sm font-medium text-alabaster">{category.name}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              )}

              {/* PRODUCTS GRID */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4"
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </motion.div>

              {/* NO RESULTS */}
              {filteredProducts.length === 0 && (
                <div className="py-20 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-bone/50 mx-auto">
                    <Package className="h-8 w-8 text-charcoal-muted" />
                  </div>
                  <p className="text-lg text-charcoal-muted">No products found</p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory(null);
                    }}
                    className="mt-4 text-sm font-medium text-olive hover:underline"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <Footer />
    </>
  );
}