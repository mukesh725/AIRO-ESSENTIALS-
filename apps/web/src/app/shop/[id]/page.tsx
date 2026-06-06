'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { ChevronLeft, Star, Leaf, MapPin, Shield, Truck, RefreshCw, Minus, Plus, ShoppingBag } from 'lucide-react';
import { getProductById, products } from '@/lib/products';
import { useCart } from '@/lib/cart-context';
import { notFound } from 'next/navigation';

const Header = dynamic(() => import('@/components/header').then(mod => mod.Header), { ssr: false });
const Footer = dynamic(() => import('@/components/footer').then(mod => mod.Footer), { ssr: false });

/*
  ========================================
  PRODUCT DETAIL PAGE STRUCTURE
  ========================================
  1. Header - Navigation bar
  2. Back Link - Navigate to shop
  3. Product Image - Large hero image
  4. Product Info - Name, price, description
  5. Quantity Selector - Add to cart
  6. Features - Delivery, returns, etc.
  7. Related Products - More from category
  8. Footer - Links
*/

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      {/* HEADER */}
      <Header />

      <main className="min-h-screen bg-alabaster pt-20">
        <div className="luxury-shell px-4 py-8 md:px-8 md:py-12">
          {/* BACK LINK */}
          <Link
            href="/shop"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-charcoal-muted hover:text-charcoal"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Shop
          </Link>

          {/* PRODUCT DETAILS GRID */}
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            {/* PRODUCT IMAGE SECTION */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-square overflow-hidden rounded-3xl bg-bone/30"
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
                unoptimized
              />
              {/* PRODUCT BADGES */}
              {product.badges && (
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  {product.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full bg-alabaster/90 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal backdrop-blur-sm"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>

            {/* PRODUCT INFO SECTION */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col justify-center"
            >
              {/* BREADCRUMB */}
              <div className="flex items-center gap-2 text-sm text-charcoal-muted">
                <Link href="/shop" className="hover:text-charcoal">Shop</Link>
                <span>/</span>
                <Link href={`/shop?category=${product.categorySlug}`} className="hover:text-charcoal">{product.category}</Link>
              </div>

              {/* CATEGORY LABEL */}
              <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-olive">
                {product.category}
              </p>

              {/* PRODUCT NAME */}
              <h1 className="mt-2 font-display text-3xl font-medium text-charcoal md:text-4xl">
                {product.name}
              </h1>

              {/* RATING */}
              <div className="mt-4 flex items-center gap-4">
                <span className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < 4 ? 'fill-olive text-olive' : 'text-stone'}`}
                    />
                  ))}
                </span>
                <span className="text-sm text-charcoal-muted">(4.2 • 128 reviews)</span>
              </div>

              {/* PRICE SECTION */}
              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-display text-4xl font-semibold text-charcoal">
                  ₹{product.price}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-charcoal-muted line-through">
                      ₹{product.originalPrice}
                    </span>
                    <span className="rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold uppercase text-alabaster">
                      Save ₹{product.originalPrice - product.price}
                    </span>
                  </>
                )}
              </div>

              {/* DESCRIPTION */}
              <p className="mt-6 text-base leading-relaxed text-charcoal-muted">
                {product.description}
              </p>

              {/* TAGS - NUTRITION & ORIGIN */}
              <div className="mt-6 flex flex-wrap gap-4">
                {product.nutrition && (
                  <div className="flex items-center gap-2 rounded-full border border-stone/30 px-4 py-2">
                    <Leaf className="h-4 w-4 text-olive" />
                    <span className="text-xs font-medium text-charcoal">{product.nutrition}</span>
                  </div>
                )}
                {product.origin && (
                  <div className="flex items-center gap-2 rounded-full border border-stone/30 px-4 py-2">
                    <MapPin className="h-4 w-4 text-charcoal-muted" />
                    <span className="text-xs font-medium text-charcoal">Origin: {product.origin}</span>
                  </div>
                )}
              </div>

              {/* QUANTITY AND ADD TO CART */}
              <div className="mt-8 border-t border-stone/30 pt-8">
                <div className="flex items-center gap-4">
                  {/* QUANTITY SELECTOR */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-stone/30 text-charcoal hover:border-olive hover:text-olive"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center font-display text-lg font-medium text-charcoal">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-stone/30 text-charcoal hover:border-olive hover:text-olive"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  {/* ADD TO CART BUTTON */}
                  <button
                    onClick={() => {
                      for (let i = 0; i < quantity; i++) {
                        addItem(product);
                      }
                    }}
                    className="flex-1 flex items-center justify-center gap-2 rounded-full bg-charcoal py-4 text-sm font-semibold uppercase tracking-[0.15em] text-alabaster transition-all duration-400 hover:bg-olive"
                  >
                    <ShoppingBag className="h-5 w-5" />
                    Add to Cart - ₹{product.price * quantity}
                  </button>
                </div>
              </div>

              {/* FEATURES SECTION */}
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-stone/30 pt-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bone/50">
                    <Truck className="h-5 w-5 text-charcoal-muted" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-charcoal">Free Delivery</p>
                    <p className="text-xs text-charcoal-muted">On orders above ₹500</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bone/50">
                    <RefreshCw className="h-5 w-5 text-charcoal-muted" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-charcoal">Easy Returns</p>
                    <p className="text-xs text-charcoal-muted">Within 24 hours</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bone/50">
                    <Shield className="h-5 w-5 text-charcoal-muted" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-charcoal">Quality Assured</p>
                    <p className="text-xs text-charcoal-muted">100% guaranteed</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bone/50">
                    <Leaf className="h-5 w-5 text-olive" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-charcoal">Organic</p>
                    <p className="text-xs text-charcoal-muted">Certified products</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RELATED PRODUCTS SECTION */}
          {relatedProducts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-20"
            >
              <h2 className="font-display text-2xl font-medium text-charcoal md:text-3xl">
                More in {product.category}
              </h2>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {relatedProducts.map((relProduct) => (
                  <Link
                    key={relProduct.id}
                    href={`/shop/${relProduct.id}`}
                    className="group block"
                  >
                    <div className="relative aspect-square overflow-hidden rounded-2xl bg-bone/30">
                      <Image
                        src={relProduct.image}
                        alt={relProduct.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        unoptimized
                      />
                    </div>
                    <h3 className="mt-3 font-display text-sm font-medium text-charcoal line-clamp-1">
                      {relProduct.name}
                    </h3>
                    <p className="mt-1 font-display text-base font-semibold text-charcoal">
                      ₹{relProduct.price}
                    </p>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* FOOTER */}
      <Footer />
    </>
  );
}