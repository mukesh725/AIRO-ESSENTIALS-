'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, ShoppingBag, Pill, Stethoscope, Scan } from 'lucide-react';

// ============================================================
// HERO SECTION - All content in one place!
// Edit in: apps/web/src/lib/homepage-content.ts
// ============================================================

// Icon mapping - don't change unless you know what you're doing
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShoppingBag,
  Pill,
  Stethoscope,
  Scan,
};

// Get content from homepage-content.ts
import { heroSection } from '@/lib/homepage-content';

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-20">
      {/* Background gradients - aesthetic only, don't change */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-alabaster via-cream/50 to-bone/30" />
        <div className="absolute left-1/4 top-1/4 h-[600px] w-[600px] rounded-full bg-olive/5 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-sage/5 blur-[100px]" />
      </div>

      <div className="luxury-shell relative px-4 md:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          {/* LEFT SIDE - Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            {/* Eyebrow label */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-olive"
            >
              <span className="h-px w-8 bg-olive/60" />
              {heroSection.eyebrow}
            </motion.p>

            {/* Main Headline - from content file */}
            <h1
              className="font-display text-5xl font-medium leading-[0.95] tracking-tight-extra text-charcoal md:text-6xl lg:text-7xl xl:text-[5.5rem]"
              dangerouslySetInnerHTML={{ __html: heroSection.headline }}
            />

            {/* Description - from content file */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8 max-w-xl text-lg leading-relaxed text-charcoal-muted"
            >
              {heroSection.description}
            </motion.p>

            {/* Buttons - from content file */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href={heroSection.primaryButton.link}
                className="group inline-flex h-14 items-center justify-center gap-3 bg-charcoal px-8 text-sm font-semibold uppercase tracking-[0.15em] text-alabaster transition-all duration-400 ease-luxury-out hover:bg-olive hover:gap-4"
              >
                {heroSection.primaryButton.text}
                <ArrowRight className="h-4 w-4 transition-transform duration-400" />
              </a>
              <a
                href={heroSection.secondaryButton.link}
                className="inline-flex h-14 items-center justify-center gap-3 border border-charcoal/15 bg-alabaster px-8 text-sm font-semibold uppercase tracking-[0.15em] text-charcoal transition-all duration-400 hover:border-charcoal/30 hover:bg-bone/50"
              >
                {heroSection.secondaryButton.text}
              </a>
            </motion.div>

            {/* Services icons - from content file */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="mt-12 flex items-center gap-6"
            >
              {heroSection.services.map((service) => {
                const Icon = iconMap[service.icon] || ShoppingBag;
                return (
                  <div key={service.label} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bone/60 text-charcoal">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-sm font-semibold text-charcoal">{service.label}</p>
                      <p className="text-xs text-charcoal-muted">{service.desc}</p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE - Images */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              {heroSection.images.map((img, index) => (
                <motion.div
                  key={img.alt}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                  className={`relative overflow-hidden rounded-2xl ${index === 0 ? 'row-span-2' : ''}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={400}
                    height={index === 0 ? 824 : 400}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    unoptimized
                  />
                </motion.div>
              ))}
            </div>

            {/* Stats box - from content file */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="absolute -bottom-6 -left-6 rounded-2xl border border-stone/40 bg-alabaster/90 p-5 shadow-quiet backdrop-blur-sm md:p-6"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-olive/10">
                  <ShoppingBag className="h-5 w-5 text-olive" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-charcoal">{heroSection.stats.number}</p>
                  <p className="text-xs text-charcoal-muted">{heroSection.stats.label}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-charcoal-muted"
        >
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <div className="h-8 w-px bg-gradient-to-b from-charcoal-muted to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}