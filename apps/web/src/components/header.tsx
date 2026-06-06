'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cart-context';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Shop', href: '/shop' },
  { name: 'Pharmacy', href: '/pharmacy' },
  { name: 'Clinic', href: '/clinic' },
  { name: 'Checkout', href: '/checkout' },
  { name: 'About', href: '/#about' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-600 ${
          isScrolled
            ? 'bg-alabaster/80 backdrop-blur-xl border-b border-stone/30'
            : 'bg-transparent'
        }`}
      >
        <div className="luxury-shell flex h-20 items-center justify-between px-4 md:px-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-semibold tracking-tight text-charcoal font-display">
              AIRO
            </span>
            <span className="text-xs font-medium tracking-[0.2em] text-charcoal-muted uppercase">
              Essentials
            </span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-charcoal-muted transition-colors duration-300 hover:text-charcoal"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative rounded-full border border-stone/30 bg-alabaster/50 p-2.5 text-charcoal transition-all duration-300 hover:border-olive hover:text-olive"
              aria-label="Open cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-olive text-[10px] font-bold text-alabaster">
                  {totalItems}
                </span>
              )}
            </button>
            <Link
              href="/shop"
              className="hidden rounded-full bg-charcoal px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-alabaster transition-all duration-400 hover:bg-olive md:block"
            >
              Shop Now
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6 text-charcoal" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-alabaster/95 backdrop-blur-xl"
          >
            <div className="luxury-shell flex h-20 items-center justify-between px-4">
              <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                <span className="text-xl font-semibold tracking-tight text-charcoal font-display">
                  AIRO
                </span>
                <span className="text-xs font-medium tracking-[0.2em] text-charcoal-muted uppercase">
                  Essentials
                </span>
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2"
                aria-label="Close menu"
              >
                <X className="h-6 w-6 text-charcoal" />
              </button>
            </div>
            <nav className="flex flex-col items-center justify-center gap-6 pt-12">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="w-full px-4"
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-3 text-center font-display text-2xl font-light text-charcoal hover:text-olive"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-4 px-4"
              >
                <Link
                  href="/shop"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full rounded-full bg-charcoal py-4 text-center text-sm font-semibold uppercase tracking-[0.15em] text-alabaster"
                >
                  Start Shopping
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}