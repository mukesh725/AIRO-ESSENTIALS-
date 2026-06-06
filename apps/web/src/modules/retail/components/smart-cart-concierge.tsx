"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Sparkles, X } from "lucide-react";
import { motionPreset } from "@airo/ui";
import { featuredProduct } from "../data/products";

export function SmartCartConcierge() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-charcoal text-alabaster shadow-quiet transition-transform duration-[400ms] ease-luxury-out hover:-translate-y-1"
        aria-label="Open cart concierge"
      >
        <ShoppingBag className="h-5 w-5" />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={motionPreset}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-charcoal/10 bg-alabaster p-8 shadow-quiet"
            aria-label="Smart cart concierge"
          >
            <div className="mb-12 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-charcoal-muted">Concierge</p>
                <h2 className="mt-3 font-serif text-4xl">Smart Cart</h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-charcoal/10"
                aria-label="Close cart concierge"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="border-y border-charcoal/10 py-8">
              <div className="relative mb-6 aspect-[4/3] overflow-hidden bg-bone/50">
                <Image
                  src={featuredProduct.image.src}
                  alt={featuredProduct.image.alt}
                  fill
                  sizes="448px"
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="flex items-start justify-between gap-8">
                <div>
                  <p className="font-serif text-2xl">{featuredProduct.name}</p>
                  <p className="mt-3 text-sm leading-6 text-charcoal-muted">{featuredProduct.note}</p>
                </div>
                <span className="text-sm">{featuredProduct.price}</span>
              </div>
            </div>

            <div className="mt-10 bg-bone/60 p-6">
              <Sparkles className="mb-6 h-5 w-5 text-saffron" />
              <p className="font-serif text-2xl">Wellness pairing</p>
              <p className="mt-3 text-sm leading-6 text-charcoal-muted">
                Because your cart includes turmeric, AIRO recommends a {featuredProduct.wellnessPairing.toLowerCase()}.
              </p>
              <a
                href="#clinic"
                onClick={() => setOpen(false)}
                className="mt-6 inline-flex text-xs font-semibold uppercase tracking-[0.22em]"
              >
                Book priority care
              </a>
            </div>

            <button className="mt-auto h-14 bg-charcoal text-sm font-medium uppercase tracking-[0.22em] text-alabaster">
              Reserve cart
            </button>
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  );
}
