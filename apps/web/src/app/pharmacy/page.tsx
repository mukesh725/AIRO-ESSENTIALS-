'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import {
  Pill,
  Search,
  FileText,
  Clock,
  Truck,
  Shield,
  ChevronRight,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { useCart } from '@/lib/cart-context';

const Header = dynamic(() => import('@/components/header').then(mod => mod.Header), { ssr: false });
const Footer = dynamic(() => import('@/components/footer').then(mod => mod.Footer), { ssr: false });

/*
  ========================================
  PHARMACY PAGE STRUCTURE
  ========================================
  1. Header - Navigation bar
  2. Hero Banner - Pharmacy title and intro
  3. Services Grid - 4 service features
  4. Medicine Search - Search and filter
  5. Medicine Grid - Product cards
  6. Prescription Upload - Upload section
  7. Footer - Links
*/

// SAMPLE MEDICINES DATA
const medicines = [
  {
    id: 'crocin-500',
    name: 'Crocin 500mg',
    description: 'Pain relief & fever reducer',
    price: 30,
    category: 'Pain Relief',
    inStock: true,
    requiresPrescription: false,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
  },
  {
    id: 'combiflam',
    name: 'Combiflam',
    description: 'Pain & inflammation relief',
    price: 45,
    category: 'Pain Relief',
    inStock: true,
    requiresPrescription: false,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
  },
  {
    id: 'omez-20',
    name: 'Omez 20mg',
    description: 'Acid reducer for acidity',
    price: 65,
    category: 'Digestive',
    inStock: true,
    requiresPrescription: false,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
  },
  {
    id: 'montair-lc',
    name: 'Montair LC',
    description: 'Allergy & cold relief',
    price: 120,
    category: 'Allergy',
    inStock: true,
    requiresPrescription: false,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
  },
  {
    id: 'neurobion',
    name: 'Neurobion Forte',
    description: 'Vitamin B complex supplement',
    price: 35,
    category: 'Supplements',
    inStock: true,
    requiresPrescription: false,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
  },
  {
    id: 'shelcal',
    name: 'Shelcal 500',
    description: 'Calcium supplement',
    price: 95,
    category: 'Supplements',
    inStock: true,
    requiresPrescription: false,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
  },
  {
    id: 'aspirin',
    name: 'Aspirin 75mg',
    description: 'Blood thinner & pain relief',
    price: 25,
    category: 'Cardiac',
    inStock: true,
    requiresPrescription: true,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
  },
  {
    id: 'metformin',
    name: 'Metformin 500mg',
    description: 'Diabetes management',
    price: 55,
    category: 'Diabetes',
    inStock: true,
    requiresPrescription: true,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
  },
];

const categories = ['All', 'Pain Relief', 'Digestive', 'Allergy', 'Supplements', 'Cardiac', 'Diabetes'];

// SERVICES OFFERED
const services = [
  {
    icon: FileText,
    title: 'Upload Prescription',
    description: 'Upload your prescription and we&apos;ll arrange your medicines',
  },
  {
    icon: Clock,
    title: '24/7 Pharmacy',
    description: 'Round-the-clock pharmacy services for your needs',
  },
  {
    icon: Truck,
    title: 'Home Delivery',
    description: 'Free delivery on orders above ₹300',
  },
  {
    icon: Shield,
    title: 'Certified Pharmacists',
    description: 'Expert guidance from qualified pharmacists',
  },
];

export default function PharmacyPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { addItem } = useCart();

  const filteredMedicines = medicines.filter((med) => {
    const matchesSearch =
      searchQuery === '' ||
      med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' || med.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const addToCart = (med: typeof medicines[0]) => {
    if (med.requiresPrescription) {
      alert('This medicine requires a prescription. Please upload your prescription.');
      return;
    }
    addItem({
      id: med.id,
      name: med.name,
      description: med.description,
      price: med.price,
      image: med.image,
      category: 'Pharmacy',
      categorySlug: 'pharmacy',
      inStock: med.inStock,
      unit: '1 strip',
    });
  };

  return (
    <>
      {/* HEADER */}
      <Header />

      <main className="min-h-screen bg-alabaster pt-20">
        {/* HERO BANNER SECTION */}
        <div className="relative bg-charcoal py-16 md:py-24">
          <div className="absolute inset-0 opacity-20">
            <Image
              src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1200&h=600&fit=crop"
              alt="Pharmacy"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <div className="luxury-shell relative px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* BREADCRUMB */}
              <div className="flex items-center gap-2 text-sm text-alabaster/70">
                <Link href="/" className="hover:text-alabaster">Home</Link>
                <span>/</span>
                <span className="text-alabaster">Pharmacy</span>
              </div>

              {/* HERO CONTENT */}
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-olive/20">
                  <Pill className="h-6 w-6 text-olive" />
                </div>
                <h1 className="font-display text-4xl font-medium text-alabaster md:text-5xl">
                  Pharmacy
                </h1>
              </div>
              <p className="mt-4 max-w-xl text-lg text-alabaster/70">
                Get your medicines delivered to your doorstep. Upload prescription or browse OTC products.
              </p>
            </motion.div>
          </div>
        </div>

        {/* SERVICES SECTION */}
        <div className="luxury-shell px-4 py-12 md:px-8 md:py-16">
          <div className="grid gap-8 md:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4 rounded-2xl border border-stone/30 bg-alabaster p-6"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bone/50">
                    <Icon className="h-5 w-5 text-olive" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-medium text-charcoal">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-sm text-charcoal-muted">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* MEDICINES SECTION */}
        <div className="bg-bone/30 py-12 md:py-16">
          <div className="luxury-shell px-4 md:px-8">
            {/* SECTION HEADER */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-2xl font-medium text-charcoal md:text-3xl">
                  Medicines & Health Products
                </h2>
                <p className="mt-2 text-charcoal-muted">
                  Browse our collection of genuine medicines and health products
                </p>
              </div>
              <Link
                href="/shop"
                className="flex items-center gap-2 text-sm font-medium text-olive hover:underline"
              >
                View all products
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            {/* SEARCH AND FILTERS */}
            <div className="mb-8">
              <div className="relative max-w-md">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal-muted" />
                <input
                  type="text"
                  placeholder="Search medicines..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-2xl border border-stone/30 bg-alabaster py-3 pl-12 pr-4 text-sm text-charcoal placeholder:text-charcoal-muted focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                />
              </div>

              {/* CATEGORY TABS */}
              <div className="mt-4 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                      selectedCategory === category
                        ? 'bg-charcoal text-alabaster'
                        : 'border border-stone/30 text-charcoal-muted hover:border-olive'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* MEDICINES GRID */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {filteredMedicines.map((medicine) => (
                <motion.div
                  key={medicine.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group rounded-2xl border border-stone/30 bg-alabaster p-4"
                >
                  {/* MEDICINE IMAGE */}
                  <div className="relative aspect-square overflow-hidden rounded-xl bg-bone/30">
                    <Image
                      src={medicine.image}
                      alt={medicine.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                    {/* PRESCRIPTION BADGE */}
                    {medicine.requiresPrescription && (
                      <div className="absolute left-2 top-2 rounded-full bg-amber-500 px-2 py-1 text-[10px] font-bold uppercase text-charcoal">
                        Rx Required
                      </div>
                    )}
                    {/* STOCK STATUS */}
                    <div className={`absolute right-2 top-2 flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-medium ${
                      medicine.inStock
                        ? 'bg-green-500 text-alabaster'
                        : 'bg-red-500 text-alabaster'
                    }`}>
                      {medicine.inStock ? (
                        <>
                          <CheckCircle className="h-3 w-3" />
                          In Stock
                        </>
                      ) : (
                        <>
                          <AlertCircle className="h-3 w-3" />
                          Out of Stock
                        </>
                      )}
                    </div>
                  </div>

                  {/* MEDICINE DETAILS */}
                  <div className="mt-4">
                    <p className="text-xs font-medium uppercase tracking-wider text-olive">
                      {medicine.category}
                    </p>
                    <h3 className="mt-1 font-display text-base font-medium text-charcoal">
                      {medicine.name}
                    </h3>
                    <p className="mt-1 text-sm text-charcoal-muted">{medicine.description}</p>

                    {/* PRICE AND ADD BUTTON */}
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-display text-xl font-semibold text-charcoal">
                        ₹{medicine.price}
                      </span>
                      <button
                        onClick={() => addToCart(medicine)}
                        disabled={!medicine.inStock}
                        className="rounded-full bg-charcoal px-4 py-2 text-xs font-semibold uppercase tracking-wider text-alabaster transition-all hover:bg-olive disabled:opacity-50"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* NO RESULTS */}
            {filteredMedicines.length === 0 && (
              <div className="py-16 text-center">
                <Pill className="mx-auto h-12 w-12 text-charcoal-muted" />
                <p className="mt-4 text-lg text-charcoal-muted">No medicines found</p>
              </div>
            )}
          </div>
        </div>

        {/* PRESCRIPTION UPLOAD SECTION */}
        <div className="luxury-shell px-4 py-12 md:px-8 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-olive/10 p-8 md:p-12"
          >
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h3 className="font-display text-2xl font-medium text-charcoal md:text-3xl">
                  Have a Prescription?
                </h3>
                <p className="mt-4 text-charcoal-muted">
                  Upload your prescription and our pharmacists will prepare your medicines. We&apos;ll contact you for verification.
                </p>
                <button className="mt-6 rounded-full bg-charcoal px-8 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-alabaster transition-all hover:bg-olive">
                  Upload Prescription
                </button>
              </div>
              <div className="flex items-center justify-center">
                <div className="rounded-2xl border-2 border-dashed border-stone/30 p-8 text-center">
                  <FileText className="mx-auto h-12 w-12 text-charcoal-muted" />
                  <p className="mt-4 text-sm text-charcoal-muted">
                    Drag & drop your prescription here
                  </p>
                  <p className="mt-2 text-xs text-charcoal-muted">
                    Supports PDF, JPG, PNG
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* FOOTER */}
      <Footer />
    </>
  );
}