'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Pill, Stethoscope, Scan, ShoppingBasket, Sparkles, Laptop, ArrowUpRight, ArrowRight } from 'lucide-react';

type ServiceSize = 'large' | 'medium' | 'small';

interface Service {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  accent: string;
  size: ServiceSize;
}

const services: Service[] = [
  {
    icon: ShoppingBasket,
    title: 'Healthy Grocery',
    description: 'Organic produce, functional foods, wellness nutrition, pantry staples & fresh essentials',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=600&fit=crop',
    imageAlt: 'Fresh organic vegetables and produce',
    accent: 'olive',
    size: 'large',
  },
  {
    icon: Pill,
    title: 'Pharmacy',
    description: 'Prescription medicines, OTC drugs, health supplements & wellness products',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&fit=crop',
    imageAlt: 'Pharmacy medicines and supplements',
    accent: 'sage',
    size: 'medium',
  },
  {
    icon: Stethoscope,
    title: 'Minute Clinic',
    description: 'Quick consultations, health checks, minor treatments & preventive care',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=600&fit=crop',
    imageAlt: 'Medical consultation',
    accent: 'warm-gray',
    size: 'small',
  },
  {
    icon: Scan,
    title: 'Diagnostics',
    description: 'Lab tests, health screenings, preventive diagnostics & blood work',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=600&h=600&fit=crop',
    imageAlt: 'Medical diagnostics and lab equipment',
    accent: 'olive',
    size: 'medium',
  },
  {
    icon: Sparkles,
    title: 'Wellness Retail',
    description: 'Premium wellness products, supplements, self-care & holistic health',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=600&fit=crop',
    imageAlt: 'Wellness and beauty products',
    accent: 'sage',
    size: 'small',
  },
  {
    icon: Laptop,
    title: 'Digital Health',
    description: 'Telehealth, health records, AI recommendations & virtual care',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=600&fit=crop',
    imageAlt: 'Digital health app on tablet',
    accent: 'charcoal-muted',
    size: 'large',
  },
];

export function EcosystemGrid() {
  return (
    <section id="health-hub" className="py-24 md:py-40">
      <div className="luxury-shell-lg px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-24"
        >
          <span className="mb-6 block text-xs font-semibold uppercase tracking-[0.25em] text-olive">
            All Under One Roof
          </span>
          <h2 className="font-display text-4xl font-medium leading-tight tracking-tight text-charcoal md:text-5xl lg:text-6xl">
            Your complete
            <br />
            <span className="text-charcoal-muted">health ecosystem.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-charcoal-muted">
            From fresh groceries to pharmacy, clinic & diagnostics — everything you need for a healthy life, in one place.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            const sizeClasses = {
              large: 'md:col-span-2 md:row-span-2',
              medium: 'md:col-span-1 md:row-span-2',
              small: '',
            };

            return (
              <motion.a
                key={service.title}
                href={`#${service.title.toLowerCase().replace(' ', '-')}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -8 }}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border border-stone/40 bg-alabaster transition-all duration-500 hover:border-stone/80 hover:shadow-quiet ${sizeClasses[service.size]}`}
              >
                <div className="relative h-48 overflow-hidden md:h-64 lg:h-72">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-alabaster/90 backdrop-blur-sm">
                        <Icon className="h-5 w-5 text-charcoal" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-medium text-alabaster">
                          {service.title}
                        </h3>
                        <p className="text-xs text-alabaster/70">{service.description.split(',')[0]}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-sm leading-relaxed text-charcoal-muted">
                    {service.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.15em] text-olive">
                      Explore
                    </span>
                    <ArrowRight className="h-3 w-3 text-olive transition-transform duration-500 group-hover:translate-x-1" />
                  </div>
                </div>

                <div
                  className={`absolute -bottom-20 -right-20 rounded-full opacity-10 transition-all duration-700 group-hover:scale-150 group-hover:opacity-20 ${
                    service.accent === 'olive'
                      ? 'bg-olive'
                      : service.accent === 'sage'
                      ? 'bg-sage'
                      : 'bg-warm-gray'
                  }`}
                  style={{
                    width: service.size === 'large' ? '200px' : '120px',
                    height: service.size === 'large' ? '200px' : '120px',
                  }}
                />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}