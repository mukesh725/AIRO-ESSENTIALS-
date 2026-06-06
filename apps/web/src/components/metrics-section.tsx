'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const metrics = [
  { value: 12000, suffix: '+', label: 'Daily customer engagement', prefix: '' },
  { value: 6, suffix: '', label: 'Integrated healthcare services', prefix: '' },
  { value: 85, suffix: '%', label: 'Preventive care effectiveness', prefix: '' },
  { value: 50, suffix: '+', label: 'Locations expanding globally', prefix: '' },
];

function AnimatedCounter({
  value,
  suffix,
  prefix,
}: {
  value: number;
  suffix: string;
  prefix: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function MetricsSection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-40">
      <div className="absolute inset-0 -z-10 bg-bone/30" />

      <div className="luxury-shell-lg px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center md:mb-24"
        >
          <span className="mb-6 block text-xs font-semibold uppercase tracking-[0.25em] text-olive">
            Impact
          </span>
          <h2 className="font-display text-4xl font-medium leading-tight tracking-tight text-charcoal md:text-5xl lg:text-6xl">
            Numbers that <span className="text-olive">matter.</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative overflow-hidden rounded-3xl border border-stone/40 bg-alabaster p-8 md:p-10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-olive/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative">
                <p className="font-display text-5xl font-medium leading-none tracking-tight text-charcoal md:text-6xl lg:text-7xl">
                  <AnimatedCounter
                    value={metric.value}
                    suffix={metric.suffix}
                    prefix={metric.prefix}
                  />
                </p>
                <p className="mt-6 text-sm font-medium uppercase tracking-wider text-charcoal-muted">
                  {metric.label}
                </p>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-stone/30">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.5 + index * 0.1 }}
                  className="h-full bg-olive"
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-20 rounded-3xl border border-stone/40 bg-charcoal p-10 md:p-16"
        >
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <h3 className="font-display text-3xl font-medium leading-tight text-alabaster md:text-4xl">
                Ready to transform your
                <br />
                <span className="text-sage">health journey?</span>
              </h3>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-alabaster/70">
                Join thousands who&apos;ve already discovered the future of integrated wellness.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#essentials"
                className="inline-flex h-14 items-center justify-center rounded-full bg-alabaster px-8 text-sm font-semibold uppercase tracking-[0.15em] text-charcoal transition-all duration-400 hover:bg-olive hover:text-alabaster"
              >
                Get Started
              </a>
              <a
                href="#about"
                className="inline-flex h-14 items-center justify-center rounded-full border border-alabaster/30 px-8 text-sm font-semibold uppercase tracking-[0.15em] text-alabaster transition-all duration-400 hover:bg-alabaster/10"
              >
                Learn More
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}