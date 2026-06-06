'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { ShoppingBag, ScanLine, BrainCircuit, HeartPulse, ArrowDown } from 'lucide-react';

const experiences = [
  {
    step: '01',
    icon: ShoppingBag,
    title: 'Shop Mindfully',
    description:
      'Begin your journey in our curated healthy grocery space. Every product is selected for its nutritional value and wellness benefits.',
    highlight: 'Organic produce, functional foods, wellness essentials',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop',
    imageAlt: 'Fresh organic produce in grocery store',
  },
  {
    step: '02',
    icon: ScanLine,
    title: 'Gain Insights',
    description:
      'Advanced diagnostics provide a window into your health. Quick tests, comprehensive screenings, and preventive checks.',
    highlight: 'Same-day results, actionable health data',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&h=600&fit=crop',
    imageAlt: 'Medical diagnostics and lab equipment',
  },
  {
    step: '03',
    icon: BrainCircuit,
    title: 'Receive Recommendations',
    description:
      'Our AI analyzes your shopping patterns and health data to deliver personalized nutrition and wellness recommendations.',
    highlight: 'AI-powered, data-driven, tailored to you',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&h=600&fit=crop',
    imageAlt: 'Wellness and personalized nutrition',
  },
  {
    step: '04',
    icon: HeartPulse,
    title: 'Live Better',
    description:
      'Experience the power of integrated care. Your groceries, health insights, and wellness journey converge into lasting wellbeing.',
    highlight: 'Seamless integration, lasting results',
    image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=800&h=600&fit=crop',
    imageAlt: 'Healthy lifestyle and wellness',
  },
];

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <section ref={containerRef} className="relative py-24 md:py-40">
      <div className="luxury-shell-lg px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 text-center md:mb-32"
        >
          <span className="mb-6 block text-xs font-semibold uppercase tracking-[0.25em] text-olive">
            Your Journey
          </span>
          <h2 className="font-display text-4xl font-medium leading-tight tracking-tight text-charcoal md:text-5xl lg:text-6xl">
            From shopping to <span className="text-olive">better living.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-charcoal-muted">
            A seamless journey where every step advances your wellness goals.
          </p>
        </motion.div>

        <div className="relative space-y-24 md:space-y-32">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={exp.step}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className={`grid gap-8 lg:grid-cols-2 lg:gap-16 lg:items-center ${
                  isEven ? '' : 'lg:[&>*:first-child]:order-2'
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                  <Image
                    src={exp.image}
                    alt={exp.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
                  <div className="absolute bottom-6 left-6 flex h-12 w-12 items-center justify-center rounded-full bg-alabaster/90 backdrop-blur-sm">
                    <span className="font-display text-sm font-medium text-charcoal">{exp.step}</span>
                  </div>
                </div>

                <div className={isEven ? 'lg:text-left' : 'lg:text-right'}>
                  <div
                    className={`mb-6 inline-flex rounded-2xl bg-bone/60 p-4 text-olive ${
                      isEven ? 'lg:justify-start' : 'lg:justify-end'
                    }`}
                  >
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-3xl font-medium text-charcoal md:text-4xl">
                    {exp.title}
                  </h3>
                  <p className={`mt-4 max-w-md text-base leading-relaxed text-charcoal-muted ${isEven ? '' : 'lg:ml-auto'}`}>
                    {exp.description}
                  </p>
                  <div className={`mt-6 inline-flex items-center gap-2 ${isEven ? 'lg:justify-start' : 'lg:justify-end'}`}>
                    <span className="h-px w-8 bg-olive/40" />
                    <span className="text-xs font-medium uppercase tracking-wider text-olive">
                      {exp.highlight}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          style={{ y }}
          className="mt-24 text-center md:mt-40"
        >
          <div className="inline-flex flex-col items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-olive/10">
              <ArrowDown className="h-8 w-8 text-olive" />
            </div>
            <p className="text-sm font-medium uppercase tracking-wider text-charcoal-muted">
              Your journey starts here
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}