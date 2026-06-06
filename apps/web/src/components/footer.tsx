'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';

const footerLinks = {
  shop: [
    { name: 'All Products', href: '/shop' },
    { name: 'Fresh Produce', href: '/shop?category=fresh-produce' },
    { name: 'Dairy & Eggs', href: '/shop?category=dairy-eggs' },
    { name: 'Pantry Staples', href: '/shop?category=pantry-staples' },
    { name: 'Supplements', href: '/shop?category=supplements' },
  ],
  services: [
    { name: 'Pharmacy', href: '/pharmacy' },
    { name: 'Minute Clinic', href: '/clinic' },
    { name: 'Diagnostics', href: '/diagnostics' },
    { name: 'Digital Health', href: '/digital-health' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Locations', href: '/locations' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact', href: '/contact' },
  ],
};

const socials = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export function Footer() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <footer className="relative border-t border-stone/40 bg-alabaster">
      <div className="luxury-shell-lg px-4 md:px-8">
        <div className="py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            <div className="lg:col-span-2">
              <Link href="/" className="inline-flex items-center gap-2">
                <span className="text-2xl font-semibold tracking-tight text-charcoal font-display">
                  AIRO
                </span>
                <span className="text-xs font-medium tracking-[0.2em] text-charcoal-muted uppercase">
                  Essentials
                </span>
              </Link>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-charcoal-muted">
                Your complete health ecosystem. Fresh groceries, pharmacy, clinic & diagnostics — all under one roof.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 rounded-full border border-stone/40 bg-bone/30 px-6 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                />
                <button
                  type="submit"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-charcoal text-alabaster transition-colors duration-300 hover:bg-olive"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>

            <div>
              <h4 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal">
                Shop
              </h4>
              <ul className="space-y-4">
                {footerLinks.shop.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-charcoal-muted transition-colors duration-300 hover:text-charcoal"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal">
                Services
              </h4>
              <ul className="space-y-4">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-charcoal-muted transition-colors duration-300 hover:text-charcoal"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal">
                Company
              </h4>
              <ul className="space-y-4">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-charcoal-muted transition-colors duration-300 hover:text-charcoal"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-stone/30 py-8 md:flex-row">
          <p className="text-sm text-charcoal-muted">
            © {new Date().getFullYear()} AIRO Essentials. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-charcoal-muted transition-colors duration-300 hover:text-charcoal"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}