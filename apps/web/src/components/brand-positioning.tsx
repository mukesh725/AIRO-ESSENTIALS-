'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Leaf, Heart, Shield, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: 'Organic Foods',
    description: 'Farm-fresh produce and ingredients sourced directly from trusted growers.',
  },
  {
    icon: Heart,
    title: 'Functional Nutrition',
    description: 'Personalized nutrition plans powered by AI and expert guidance.',
  },
  {
    icon: Shield,
    title: 'Diagnostics Integration',
    description: 'Seamless health insights that inform your daily wellness choices.',
  },
  {
    icon: Sparkles,
    title: 'Preventive Healthcare',
    description: 'Proactive care that keeps you ahead of health concerns.',
  },
];

export function BrandPositioning() {
  return (
    <section className="relative overflow-hidden py-24 md:py-40">
      <div className="luxury-shell-lg relative px-4 md:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="mb-6 block text-xs font-semibold uppercase tracking-[0.25em] text-olive">
              Our Philosophy
            </span>
            <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-charcoal md:text-5xl lg:text-6xl">
              Food is the
              <br />
              <span className="text-olive">first medicine.</span>
            </h2>
            <div className="mt-10 h-px w-24 bg-charcoal/20" />
            <p className="mt-10 max-w-lg text-lg leading-relaxed text-charcoal-muted">
              At AIRO Essentials, we believe food and healthcare are inseparable. Shop for groceries, and your choices are informed by health data. Get a checkup, and your nutrition adapts. Everything connects.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {['Farm to table', 'Doctor-approved nutrition', 'AI-personalized'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-stone/40 bg-bone/50 px-4 py-2 text-xs font-medium uppercase tracking-wider text-charcoal-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-6"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  whileHover={{ x: 8 }}
                  className="group flex items-start gap-5 rounded-2xl border border-stone/50 bg-alabaster/50 p-6 transition-all duration-400 hover:border-stone hover:bg-bone/30"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bone/60 text-olive transition-colors duration-400 group-hover:bg-olive group-hover:text-alabaster">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-medium text-charcoal">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-24 grid gap-8 rounded-3xl bg-charcoal p-8 md:grid-cols-2 md:p-16"
        >
          <div className="relative aspect-video overflow-hidden rounded-2xl md:aspect-auto">
            <Image
              src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&h=400&fit=crop"
              alt="Fresh produce and health"
              fill
              className="object-cover opacity-60"
              unoptimized
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-alabaster/20 backdrop-blur-sm">
                <Leaf className="h-8 w-8 text-alabaster" />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <h3 className="font-display text-3xl font-medium leading-tight text-alabaster md:text-4xl">
              One basket.
              <br />
              <span className="text-sage">Complete wellness.</span>
            </h3>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-alabaster/70">
              Your grocery cart meets your health profile. Get personalized suggestions based on your diagnostics, lab results, and wellness goals.
            </p>
            <div className="mt-8 flex gap-4">
              {['Personalized', 'Connected', 'Smart'].map((word) => (
                <span
                  key={word}
                  className="rounded-full border border-alabaster/20 bg-alabaster/5 px-4 py-2 text-xs font-medium uppercase tracking-wider text-alabaster/80"
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}