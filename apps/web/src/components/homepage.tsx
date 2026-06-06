'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  ArrowRight,
  ShoppingBag,
  Pill,
  Stethoscope,
  Scan,
  Leaf,
  Heart,
  Shield,
  Sparkles,
  ShoppingBasket,
  Laptop,
  ScanLine,
  BrainCircuit,
  HeartPulse,
  ArrowDown,
} from 'lucide-react';
import { useCart } from '@/lib/cart-context';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShoppingBag,
  Pill,
  Stethoscope,
  Scan,
  Leaf,
  Heart,
  Shield,
  Sparkles,
  ShoppingBasket,
  Laptop,
  ScanLine,
  BrainCircuit,
  HeartPulse,
};

// ============================================================
// ALL HOMEPAGE CONTENT - EDIT EVERYTHING HERE!
// ============================================================

// HERO SECTION CONTENT
const heroContent = {
  eyebrow: 'Next-Gen Health Hub',
  headline: 'Where wellness<br/>meets daily life.',
  description:
    'Your complete health ecosystem — from fresh groceries to pharmacy, diagnostics & minute clinics. Everything for a healthy life, all in one place.',
  primaryButton: { text: 'Start Shopping', link: '/shop' },
  secondaryButton: { text: 'Explore Services', link: '#health-hub' },
  services: [
    { icon: 'ShoppingBasket', label: 'Grocery', desc: 'Organic & healthy' },
    { icon: 'Pill', label: 'Pharmacy', desc: 'Medicines & supplements' },
    { icon: 'Stethoscope', label: 'Minute Clinic', desc: 'Quick consultations' },
    { icon: 'Scan', label: 'Diagnostics', desc: 'Lab tests & screenings' },
  ],
  images: [
    { src: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=1600&fit=crop', alt: 'Fresh organic produce' },
    { src: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&h=800&fit=crop', alt: 'Pharmacy medicines' },
    { src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=800&fit=crop', alt: 'Medical consultation' },
  ],
  stats: { number: '50K+', label: 'Happy Customers' },
};

// BRAND SECTION CONTENT
const brandContent = {
  eyebrow: 'Our Philosophy',
  title: 'Food is the',
  subtitle: 'first medicine.',
  description:
    'At AIRO Essentials, we believe food and healthcare are inseparable. Shop for groceries, and your choices are informed by health data. Get a checkup, and your nutrition adapts. Everything connects.',
  tags: ['Farm to table', 'Doctor-approved nutrition', 'AI-personalized'],
  features: [
    { icon: 'Leaf', title: 'Organic Foods', description: 'Farm-fresh produce and ingredients sourced directly from trusted growers.' },
    { icon: 'Heart', title: 'Functional Nutrition', description: 'Personalized nutrition plans powered by AI and expert guidance.' },
    { icon: 'Shield', title: 'Diagnostics Integration', description: 'Seamless health insights that inform your daily wellness choices.' },
    { icon: 'Sparkles', title: 'Preventive Healthcare', description: 'Proactive care that keeps you ahead of health concerns.' },
  ],
  ctaTitle: 'One basket.',
  ctaSubtitle: 'Complete wellness.',
  ctaDescription: 'Your grocery cart meets your health profile. Get personalized suggestions based on your diagnostics, lab results, and wellness goals.',
  ctaTags: ['Personalized', 'Connected', 'Smart'],
};

// ECOSYSTEM SECTION CONTENT
const ecosystemContent = {
  eyebrow: 'All Under One Roof',
  title: 'Your complete',
  subtitle: 'health ecosystem.',
  description: 'From fresh groceries to pharmacy, clinic & diagnostics — everything you need for a healthy life, in one place.',
  services: [
    {
      icon: 'ShoppingBasket',
      title: 'Healthy Grocery',
      description: 'Organic produce, functional foods, wellness nutrition, pantry staples & fresh essentials',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=600&fit=crop',
      imageAlt: 'Fresh organic vegetables and produce',
      accent: 'olive',
      size: 'large' as const,
      link: '/shop',
    },
    {
      icon: 'Pill',
      title: 'Pharmacy',
      description: 'Prescription medicines, OTC drugs, health supplements & wellness products',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&fit=crop',
      imageAlt: 'Pharmacy medicines and supplements',
      accent: 'sage',
      size: 'medium' as const,
      link: '/pharmacy',
    },
    {
      icon: 'Stethoscope',
      title: 'Minute Clinic',
      description: 'Quick consultations, health checks, minor treatments & preventive care',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=600&fit=crop',
      imageAlt: 'Medical consultation',
      accent: 'warm-gray',
      size: 'small' as const,
      link: '/clinic',
    },
    {
      icon: 'Scan',
      title: 'Diagnostics',
      description: 'Lab tests, health screenings, preventive diagnostics & blood work',
      image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=600&h=600&fit=crop',
      imageAlt: 'Medical diagnostics and lab equipment',
      accent: 'olive',
      size: 'medium' as const,
      link: '/clinic',
    },
    {
      icon: 'Sparkles',
      title: 'Wellness Retail',
      description: 'Premium wellness products, supplements, self-care & holistic health',
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=600&fit=crop',
      imageAlt: 'Wellness and beauty products',
      accent: 'sage',
      size: 'small' as const,
      link: '/shop',
    },
    {
      icon: 'Laptop',
      title: 'Digital Health',
      description: 'Telehealth, health records, AI recommendations & virtual care',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=600&fit=crop',
      imageAlt: 'Digital health app on tablet',
      accent: 'charcoal-muted',
      size: 'large' as const,
      link: '/clinic',
    },
  ],
};

// EXPERIENCE SECTION CONTENT
const experienceContent = {
  eyebrow: 'Your Journey',
  title: 'From shopping to',
  subtitle: 'better living.',
  description: 'A seamless journey where every step advances your wellness goals.',
  steps: [
    {
      step: '01',
      icon: 'ShoppingBag',
      title: 'Shop Mindfully',
      description: 'Begin your journey in our curated healthy grocery space. Every product is selected for its nutritional value and wellness benefits.',
      highlight: 'Organic produce, functional foods, wellness essentials',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop',
      imageAlt: 'Fresh organic produce in grocery store',
    },
    {
      step: '02',
      icon: 'ScanLine',
      title: 'Gain Insights',
      description: 'Advanced diagnostics provide a window into your health. Quick tests, comprehensive screenings, and preventive checks.',
      highlight: 'Same-day results, actionable health data',
      image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&h=600&fit=crop',
      imageAlt: 'Medical diagnostics and lab equipment',
    },
    {
      step: '03',
      icon: 'BrainCircuit',
      title: 'Receive Recommendations',
      description: 'Our AI analyzes your shopping patterns and health data to deliver personalized nutrition and wellness recommendations.',
      highlight: 'AI-powered, data-driven, tailored to you',
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&h=600&fit=crop',
      imageAlt: 'Wellness and personalized nutrition',
    },
    {
      step: '04',
      icon: 'HeartPulse',
      title: 'Live Better',
      description: 'Experience the power of integrated care. Your groceries, health insights, and wellness journey converge into lasting wellbeing.',
      highlight: 'Seamless integration, lasting results',
      image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=800&h=600&fit=crop',
      imageAlt: 'Healthy lifestyle and wellness',
    },
  ],
  scrollText: 'Your journey starts here',
};

// METRICS SECTION CONTENT
const metricsContent = {
  eyebrow: 'Impact',
  title: 'Numbers that',
  subtitle: 'matter.',
  metrics: [
    { value: 12000, suffix: '+', label: 'Daily customer engagement', prefix: '' },
    { value: 6, suffix: '', label: 'Integrated healthcare services', prefix: '' },
    { value: 85, suffix: '%', label: 'Preventive care effectiveness', prefix: '' },
    { value: 50, suffix: '+', label: 'Locations expanding globally', prefix: '' },
  ],
  ctaTitle: 'Ready to transform your',
  ctaSubtitle: 'health journey?',
  ctaDescription: "Join thousands who've already discovered the future of integrated wellness.",
  ctaButton1: { text: 'Get Started', link: '/shop' },
  ctaButton2: { text: 'Learn More', link: '/#about' },
};

// FOOTER CONTENT
const footerContent = {
  brand: {
    name: 'AIRO',
    subtitle: 'Essentials',
    description: 'Your complete health ecosystem — where wellness meets daily life.',
  },
  columns: [
    {
      title: 'Shop',
      links: [
        { label: 'Grocery', href: '/shop' },
        { label: 'Pharmacy', href: '/pharmacy' },
        { label: 'Wellness', href: '/shop' },
        { label: 'Supplements', href: '/shop' },
      ],
    },
    {
      title: 'Services',
      links: [
        { label: 'Minute Clinic', href: '/clinic' },
        { label: 'Diagnostics', href: '/clinic' },
        { label: 'Telehealth', href: '/clinic' },
        { label: 'Nutrition', href: '/clinic' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/#about' },
        { label: 'Contact', href: '/#contact' },
        { label: 'Careers', href: '/#careers' },
        { label: 'Press', href: '/#press' },
      ],
    },
  ],
  bottom: {
    copyright: '© 2026 AIRO Essentials. All rights reserved.',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Shipping', href: '/shipping' },
    ],
  },
};

// SPACING - Edit these to adjust section spacing
const spacing = {
  hero: 'pt-16 md:pt-20',
  brand: 'py-16 md:py-24',
  ecosystem: 'py-16 md:py-24',
  experience: 'py-16 md:py-24',
  metrics: 'py-16 md:py-24',
};

// ============================================================
// COMPONENTS START HERE
// ============================================================

// Animated Counter Component
function AnimatedCounter({ value, suffix, prefix }: { value: number; suffix: string; prefix: string }) {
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

// Header Component
function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'Pharmacy', href: '/pharmacy' },
    { name: 'Clinic', href: '/clinic' },
    { name: 'Checkout', href: '/checkout' },
    { name: 'About', href: '/#about' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-600 ${
          isScrolled ? 'bg-alabaster/80 backdrop-blur-xl border-b border-stone/30' : 'bg-transparent'
        }`}
      >
        <div className="luxury-shell flex h-20 items-center justify-between px-4 md:px-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-semibold tracking-tight text-charcoal font-display">{footerContent.brand.name}</span>
            <span className="text-xs font-medium tracking-[0.2em] text-charcoal-muted uppercase">{footerContent.brand.subtitle}</span>
          </Link>
          <nav className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="text-sm font-medium text-charcoal-muted transition-colors duration-300 hover:text-charcoal">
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
            <Link href="/shop" className="hidden rounded-full bg-charcoal px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-alabaster transition-all duration-400 hover:bg-olive md:block">
              Shop Now
            </Link>
            <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 lg:hidden" aria-label="Open menu">
              <MenuIcon className="h-6 w-6 text-charcoal" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed inset-0 z-50 bg-alabaster/95 backdrop-blur-xl">
            <div className="luxury-shell flex h-20 items-center justify-between px-4">
              <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                <span className="text-xl font-semibold tracking-tight text-charcoal font-display">{footerContent.brand.name}</span>
                <span className="text-xs font-medium tracking-[0.2em] text-charcoal-muted uppercase">{footerContent.brand.subtitle}</span>
              </Link>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2" aria-label="Close menu">
                <XIcon className="h-6 w-6 text-charcoal" />
              </button>
            </div>
            <nav className="flex flex-col items-center justify-center gap-6 pt-12">
              {navLinks.map((link, index) => (
                <motion.div key={link.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + index * 0.05 }} className="w-full px-4">
                  <Link href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="block py-3 text-center font-display text-2xl font-light text-charcoal hover:text-olive">
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-4 px-4">
                <Link href="/shop" onClick={() => setIsMobileMenuOpen(false)} className="block w-full rounded-full bg-charcoal py-4 text-center text-sm font-semibold uppercase tracking-[0.15em] text-alabaster">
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

// Simple icon components
function MenuIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

// Hero Section
function Hero() {
  return (
    <section className={`relative min-h-screen overflow-hidden ${spacing.hero}`}>
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-alabaster via-cream/50 to-bone/30" />
        <div className="absolute left-1/4 top-1/4 h-[600px] w-[600px] rounded-full bg-olive/5 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-sage/5 blur-[100px]" />
      </div>

      <div className="luxury-shell relative px-4 md:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-olive">
              <span className="h-px w-8 bg-olive/60" />
              {heroContent.eyebrow}
            </motion.p>

            <h1 className="font-display text-5xl font-medium leading-[0.95] tracking-tight-extra text-charcoal md:text-6xl lg:text-7xl xl:text-[5.5rem]" dangerouslySetInnerHTML={{ __html: heroContent.headline }} />

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="mt-8 max-w-xl text-lg leading-relaxed text-charcoal-muted">
              {heroContent.description}
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }} className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href={heroContent.primaryButton.link} className="group inline-flex h-14 items-center justify-center gap-3 bg-charcoal px-8 text-sm font-semibold uppercase tracking-[0.15em] text-alabaster transition-all duration-400 ease-luxury-out hover:bg-olive hover:gap-4">
                {heroContent.primaryButton.text}
                <ArrowRight className="h-4 w-4 transition-transform duration-400" />
              </Link>
              <Link href={heroContent.secondaryButton.link} className="inline-flex h-14 items-center justify-center gap-3 border border-charcoal/15 bg-alabaster px-8 text-sm font-semibold uppercase tracking-[0.15em] text-charcoal transition-all duration-400 hover:border-charcoal/30 hover:bg-bone/50">
                {heroContent.secondaryButton.text}
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }} className="mt-12 flex items-center gap-6">
              {heroContent.services.map((service) => {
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

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.3 }} className="relative">
            <div className="grid grid-cols-2 gap-4">
              {heroContent.images.map((img, index) => (
                <motion.div key={img.alt} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }} className={`relative overflow-hidden rounded-2xl ${index === 0 ? 'row-span-2' : ''}`}>
                  <Image src={img.src} alt={img.alt} width={400} height={index === 0 ? 824 : 400} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" unoptimized />
                </motion.div>
              ))}
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1 }} className="absolute -bottom-6 -left-6 rounded-2xl border border-stone/40 bg-alabaster/90 p-5 shadow-quiet backdrop-blur-sm md:p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-olive/10">
                  <ShoppingBag className="h-5 w-5 text-olive" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-charcoal">{heroContent.stats.number}</p>
                  <p className="text-xs text-charcoal-muted">{heroContent.stats.label}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.5 }} className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} className="flex flex-col items-center gap-2 text-charcoal-muted">
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <div className="h-8 w-px bg-gradient-to-b from-charcoal-muted to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// Brand Section
function BrandSection() {
  return (
    <section className={`relative overflow-hidden ${spacing.brand}`}>
      <div className="luxury-shell-lg relative px-4 md:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 lg:items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>
            <span className="mb-6 block text-xs font-semibold uppercase tracking-[0.25em] text-olive">{brandContent.eyebrow}</span>
            <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-charcoal md:text-5xl lg:text-6xl">
              {brandContent.title}
              <br />
              <span className="text-olive">{brandContent.subtitle}</span>
            </h2>
            <div className="mt-10 h-px w-24 bg-charcoal/20" />
            <p className="mt-10 max-w-lg text-lg leading-relaxed text-charcoal-muted">{brandContent.description}</p>

            <div className="mt-10 flex flex-wrap gap-3">
              {brandContent.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-stone/40 bg-bone/50 px-4 py-2 text-xs font-medium uppercase tracking-wider text-charcoal-muted">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }} className="grid gap-6">
            {brandContent.features.map((feature, index) => {
              const Icon = iconMap[feature.icon] || Leaf;
              return (
                <motion.div key={feature.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 * index }} whileHover={{ x: 8 }} className="group flex items-start gap-5 rounded-2xl border border-stone/50 bg-alabaster/50 p-6 transition-all duration-400 hover:border-stone hover:bg-bone/30">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bone/60 text-olive transition-colors duration-400 group-hover:bg-olive group-hover:text-alabaster">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-medium text-charcoal">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{feature.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 1, delay: 0.3 }} className="mt-24 grid gap-8 rounded-3xl bg-charcoal p-8 md:grid-cols-2 md:p-16">
          <div className="relative aspect-video overflow-hidden rounded-2xl md:aspect-auto">
            <Image src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&h=400&fit=crop" alt="Fresh produce and health" fill className="object-cover opacity-60" unoptimized />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-alabaster/20 backdrop-blur-sm">
                <Leaf className="h-8 w-8 text-alabaster" />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <h3 className="font-display text-3xl font-medium leading-tight text-alabaster md:text-4xl">
              {brandContent.ctaTitle}
              <br />
              <span className="text-sage">{brandContent.ctaSubtitle}</span>
            </h3>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-alabaster/70">{brandContent.ctaDescription}</p>
            <div className="mt-8 flex gap-4">
              {brandContent.ctaTags.map((word) => (
                <span key={word} className="rounded-full border border-alabaster/20 bg-alabaster/5 px-4 py-2 text-xs font-medium uppercase tracking-wider text-alabaster/80">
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

// Ecosystem Section
function EcosystemSection() {
  return (
    <section id="health-hub" className={`${spacing.ecosystem}`}>
      <div className="luxury-shell-lg px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} className="mb-16 md:mb-24">
          <span className="mb-6 block text-xs font-semibold uppercase tracking-[0.25em] text-olive">{ecosystemContent.eyebrow}</span>
          <h2 className="font-display text-4xl font-medium leading-tight tracking-tight text-charcoal md:text-5xl lg:text-6xl">
            {ecosystemContent.title}
            <br />
            <span className="text-charcoal-muted">{ecosystemContent.subtitle}</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-charcoal-muted">{ecosystemContent.description}</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {ecosystemContent.services.map((service, index) => {
            const Icon = iconMap[service.icon] || ShoppingBag;
            const sizeClasses = { large: 'md:col-span-2 md:row-span-2', medium: 'md:col-span-1 md:row-span-2', small: '' };

            return (
              <motion.div key={service.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }} whileHover={{ y: -8 }} className={`group relative flex flex-col overflow-hidden rounded-3xl border border-stone/40 bg-alabaster transition-all duration-500 hover:border-stone/80 hover:shadow-quiet ${sizeClasses[service.size]}`}>
                <Link href={service.link} className="block">
                  <div className="relative h-48 overflow-hidden md:h-64 lg:h-72">
                    <Image src={service.image} alt={service.imageAlt} fill className="object-cover transition-transform duration-700 group-hover:scale-110" unoptimized />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />

                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-alabaster/90 backdrop-blur-sm">
                          <Icon className="h-5 w-5 text-charcoal" />
                        </div>
                        <div>
                          <h3 className="font-display text-xl font-medium text-alabaster">{service.title}</h3>
                          <p className="text-xs text-alabaster/70">{service.description.split(',')[0]}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-sm leading-relaxed text-charcoal-muted">{service.description}</p>
                    <div className="mt-4 flex items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.15em] text-olive">Explore</span>
                      <ArrowRight className="h-3 w-3 text-olive transition-transform duration-500 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>

                <div className={`absolute -bottom-20 -right-20 rounded-full opacity-10 transition-all duration-700 group-hover:scale-150 group-hover:opacity-20 ${service.accent === 'olive' ? 'bg-olive' : service.accent === 'sage' ? 'bg-sage' : 'bg-warm-gray'}`} style={{ width: service.size === 'large' ? '200px' : '120px', height: service.size === 'large' ? '200px' : '120px' }} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Experience Section
function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <section ref={containerRef} className={`relative ${spacing.experience}`}>
      <div className="luxury-shell-lg px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} className="mb-20 text-center md:mb-32">
          <span className="mb-6 block text-xs font-semibold uppercase tracking-[0.25em] text-olive">{experienceContent.eyebrow}</span>
          <h2 className="font-display text-4xl font-medium leading-tight tracking-tight text-charcoal md:text-5xl lg:text-6xl">
            {experienceContent.title} <span className="text-olive">{experienceContent.subtitle}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-charcoal-muted">{experienceContent.description}</p>
        </motion.div>

        <div className="relative space-y-24 md:space-y-32">
          {experienceContent.steps.map((step, index) => {
            const Icon = iconMap[step.icon] || ShoppingBag;
            const isEven = index % 2 === 0;

            return (
              <motion.div key={step.step} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }} className={`grid gap-8 lg:grid-cols-2 lg:gap-16 lg:items-center ${isEven ? '' : 'lg:[&>*:first-child]:order-2'}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                  <Image src={step.image} alt={step.imageAlt} fill className="object-cover transition-transform duration-700 hover:scale-105" unoptimized />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
                  <div className="absolute bottom-6 left-6 flex h-12 w-12 items-center justify-center rounded-full bg-alabaster/90 backdrop-blur-sm">
                    <span className="font-display text-sm font-medium text-charcoal">{step.step}</span>
                  </div>
                </div>

                <div className={isEven ? 'lg:text-left' : 'lg:text-right'}>
                  <div className={`mb-6 inline-flex rounded-2xl bg-bone/60 p-4 text-olive ${isEven ? 'lg:justify-start' : 'lg:justify-end'}`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-3xl font-medium text-charcoal md:text-4xl">{step.title}</h3>
                  <p className={`mt-4 max-w-md text-base leading-relaxed text-charcoal-muted ${isEven ? '' : 'lg:ml-auto'}`}>{step.description}</p>
                  <div className={`mt-6 inline-flex items-center gap-2 ${isEven ? 'lg:justify-start' : 'lg:justify-end'}`}>
                    <span className="h-px w-8 bg-olive/40" />
                    <span className="text-xs font-medium uppercase tracking-wider text-olive">{step.highlight}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div style={{ y }} className="mt-24 text-center md:mt-40">
          <div className="inline-flex flex-col items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-olive/10">
              <ArrowDown className="h-8 w-8 text-olive" />
            </div>
            <p className="text-sm font-medium uppercase tracking-wider text-charcoal-muted">{experienceContent.scrollText}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Metrics Section
function MetricsSection() {
  return (
    <section className={`relative overflow-hidden ${spacing.metrics}`}>
      <div className="absolute inset-0 -z-10 bg-bone/30" />

      <div className="luxury-shell-lg px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} className="mb-16 text-center md:mb-24">
          <span className="mb-6 block text-xs font-semibold uppercase tracking-[0.25em] text-olive">{metricsContent.eyebrow}</span>
          <h2 className="font-display text-4xl font-medium leading-tight tracking-tight text-charcoal md:text-5xl lg:text-6xl">
            {metricsContent.title} <span className="text-olive">{metricsContent.subtitle}</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {metricsContent.metrics.map((metric, index) => (
            <motion.div key={metric.label} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }} className="group relative overflow-hidden rounded-3xl border border-stone/40 bg-alabaster p-8 md:p-10">
              <div className="absolute inset-0 bg-gradient-to-br from-olive/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative">
                <p className="font-display text-5xl font-medium leading-none tracking-tight text-charcoal md:text-6xl lg:text-7xl">
                  <AnimatedCounter value={metric.value} suffix={metric.suffix} prefix={metric.prefix} />
                </p>
                <p className="mt-6 text-sm font-medium uppercase tracking-wider text-charcoal-muted">{metric.label}</p>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-stone/30">
                <motion.div initial={{ width: 0 }} whileInView={{ width: '100%' }} viewport={{ once: true }} transition={{ duration: 1.5, delay: 0.5 + index * 0.1 }} className="h-full bg-olive" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 1, delay: 0.4 }} className="mt-20 rounded-3xl border border-stone/40 bg-charcoal p-10 md:p-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <h3 className="font-display text-3xl font-medium leading-tight text-alabaster md:text-4xl">
                {metricsContent.ctaTitle}
                <br />
                <span className="text-sage">{metricsContent.ctaSubtitle}</span>
              </h3>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-alabaster/70">{metricsContent.ctaDescription}</p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href={metricsContent.ctaButton1.link} className="inline-flex h-14 items-center justify-center rounded-full bg-alabaster px-8 text-sm font-semibold uppercase tracking-[0.15em] text-charcoal transition-all duration-400 hover:bg-olive hover:text-alabaster">
                {metricsContent.ctaButton1.text}
              </Link>
              <Link href={metricsContent.ctaButton2.link} className="inline-flex h-14 items-center justify-center rounded-full border border-alabaster/30 px-8 text-sm font-semibold uppercase tracking-[0.15em] text-alabaster transition-all duration-400 hover:bg-alabaster/10">
                {metricsContent.ctaButton2.text}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="bg-charcoal pt-20 text-alabaster">
      <div className="luxury-shell-lg px-4 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-semibold tracking-tight font-display">{footerContent.brand.name}</span>
              <span className="text-xs font-medium tracking-[0.2em] text-alabaster/50 uppercase">{footerContent.brand.subtitle}</span>
            </div>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-alabaster/60">{footerContent.brand.description}</p>
          </div>

          {footerContent.columns.map((column) => (
            <div key={column.title}>
              <h4 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-alabaster/40">{column.title}</h4>
              <ul className="space-y-4">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-alabaster/70 transition-colors duration-300 hover:text-alabaster">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-alabaster/10 py-8 md:flex-row">
          <p className="text-sm text-alabaster/40">{footerContent.bottom.copyright}</p>
          <div className="flex gap-8">
            {footerContent.bottom.links.map((link) => (
              <Link key={link.label} href={link.href} className="text-sm text-alabaster/40 transition-colors duration-300 hover:text-alabaster">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// Smooth Scroll Component
function SmoothScroll({ children }: { children: React.ReactNode }) {
  return <div className="lenis">{children}</div>;
}

// ============================================================
// MAIN HOMEPAGE COMPONENT
// ============================================================

export function Homepage() {
  return (
    <>
      <SmoothScroll>
        <Header />
        <main>
          <Hero />
          <BrandSection />
          <EcosystemSection />
          <ExperienceSection />
          <MetricsSection />
        </main>
        <Footer />
      </SmoothScroll>
      <CartDrawer />
    </>
  );
}

// Cart Drawer - needed for header
function CartDrawer() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice, isCartOpen, setIsCartOpen } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsCartOpen(false)} className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-sm" />
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 300 }} className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-alabaster shadow-2xl">
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b border-stone/30 p-6">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="h-5 w-5 text-charcoal" />
                  <span className="font-display text-lg font-medium text-charcoal">Your Cart</span>
                  <span className="rounded-full bg-olive/10 px-2.5 py-1 text-xs font-medium text-olive">{totalItems} items</span>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="rounded-full p-2 text-charcoal-muted hover:bg-bone/50">
                  <XIcon className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-bone/50">
                      <ShoppingBag className="h-8 w-8 text-charcoal-muted" />
                    </div>
                    <p className="text-lg font-medium text-charcoal">Your cart is empty</p>
                    <p className="mt-2 text-sm text-charcoal-muted">Add some healthy goodies to get started</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item) => (
                      <motion.div key={item.product.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex gap-4 rounded-2xl border border-stone/30 bg-alabaster p-4">
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                          <Image src={item.product.image} alt={item.product.name} fill className="object-cover" unoptimized />
                        </div>
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <h4 className="font-display text-sm font-medium text-charcoal">{item.product.name}</h4>
                            <p className="text-xs text-charcoal-muted">{item.product.unit}</p>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="flex h-7 w-7 items-center justify-center rounded-full border border-stone/30 text-charcoal-muted hover:border-olive hover:text-olive">
                                <MinusIcon className="h-3 w-3" />
                              </button>
                              <span className="min-w-[24px] text-center text-sm font-medium text-charcoal">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="flex h-7 w-7 items-center justify-center rounded-full border border-stone/30 text-charcoal-muted hover:border-olive hover:text-olive">
                                <PlusIcon className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="font-display text-sm font-semibold text-charcoal">₹{item.product.price * item.quantity}</span>
                          </div>
                        </div>
                        <button onClick={() => removeItem(item.product.id)} className="self-start rounded-full p-1.5 text-charcoal-muted hover:bg-bone/50 hover:text-red-500">
                          <TrashIcon className="h-4 w-4" />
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
                    <span className="font-display text-xl font-semibold text-charcoal">₹{totalPrice}</span>
                  </div>
                  <p className="mb-4 text-xs text-charcoal-muted">Shipping and taxes calculated at checkout</p>
                  <Link href="/checkout" onClick={() => setIsCartOpen(false)} className="flex w-full items-center justify-center gap-2 rounded-full bg-charcoal py-4 text-sm font-semibold uppercase tracking-[0.15em] text-alabaster transition-all duration-400 hover:bg-olive">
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

function MinusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
    </svg>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  );
}

function TrashIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  );
}