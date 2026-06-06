'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { X, Plus, Minus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '@/lib/cart-context';

export function CartDrawer() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice, isCartOpen, setIsCartOpen } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-alabaster shadow-2xl"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b border-stone/30 p-6">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="h-5 w-5 text-charcoal" />
                  <span className="font-display text-lg font-medium text-charcoal">
                    Your Cart
                  </span>
                  <span className="rounded-full bg-olive/10 px-2.5 py-1 text-xs font-medium text-olive">
                    {totalItems} items
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="rounded-full p-2 text-charcoal-muted hover:bg-bone/50"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-bone/50">
                      <ShoppingBag className="h-8 w-8 text-charcoal-muted" />
                    </div>
                    <p className="text-lg font-medium text-charcoal">Your cart is empty</p>
                    <p className="mt-2 text-sm text-charcoal-muted">
                      Add some healthy goodies to get started
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item) => (
                      <motion.div
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex gap-4 rounded-2xl border border-stone/30 bg-alabaster p-4"
                      >
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <h4 className="font-display text-sm font-medium text-charcoal">
                              {item.product.name}
                            </h4>
                            <p className="text-xs text-charcoal-muted">
                              {item.product.unit}
                            </p>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-stone/30 text-charcoal-muted hover:border-olive hover:text-olive"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-[24px] text-center text-sm font-medium text-charcoal">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-stone/30 text-charcoal-muted hover:border-olive hover:text-olive"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="font-display text-sm font-semibold text-charcoal">
                              ₹{item.product.price * item.quantity}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="self-start rounded-full p-1.5 text-charcoal-muted hover:bg-bone/50 hover:text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {items.length > 0 && (
                <div className="border-t border-stone/30 p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-sm text-charcoal-muted">Subtotal</span>
                    <span className="font-display text-xl font-semibold text-charcoal">
                      ₹{totalPrice}
                    </span>
                  </div>
                  <p className="mb-4 text-xs text-charcoal-muted">
                    Shipping and taxes calculated at checkout
                  </p>
                  <Link
                    href="/checkout"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-charcoal py-4 text-sm font-semibold uppercase tracking-[0.15em] text-alabaster transition-all duration-400 hover:bg-olive"
                    onClick={() => setIsCartOpen(false)}
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}