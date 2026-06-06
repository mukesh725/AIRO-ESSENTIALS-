'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import {
  Stethoscope,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Video,
  FileText,
  Heart,
  Thermometer,
  Activity,
  ChevronRight,
  CheckCircle,
} from 'lucide-react';

const Header = dynamic(() => import('@/components/header').then(mod => mod.Header), { ssr: false });
const Footer = dynamic(() => import('@/components/footer').then(mod => mod.Footer), { ssr: false });

/*
  ========================================
  MINUTE CLINIC PAGE STRUCTURE
  ========================================
  1. Header - Navigation bar
  2. Hero Banner - Clinic title and intro
  3. How It Works - 4 step process
  4. Consultation Types - Service cards
  5. Appointment Booking - Date/time picker
  6. Doctor Profiles - Team section
  7. Location CTA - Find nearest clinic
  8. Footer - Links
*/

// CONSULTATION SERVICES
const services = [
  {
    id: 'general',
    name: 'General Consultation',
    description: 'Common illnesses, fever, cold, cough, and general health concerns',
    duration: '15-20 min',
    price: 299,
    icon: Stethoscope,
  },
  {
    id: 'skin',
    name: 'Skin & Hair Care',
    description: 'Acne, rashes, eczema, hair fall, and skin conditions',
    duration: '20-25 min',
    price: 399,
    icon: Activity,
  },
  {
    id: 'child',
    name: 'Child Health',
    description: 'Pediatric consultations, vaccinations guidance, and childhood issues',
    duration: '20-30 min',
    price: 349,
    icon: Heart,
  },
  {
    id: 'women',
    name: 'Women\'s Health',
    description: 'PCOS, menstrual health, pregnancy guidance, and menopause',
    duration: '20-25 min',
    price: 399,
    icon: Heart,
  },
  {
    id: 'nutrition',
    name: 'Nutrition & Diet',
    description: 'Weight management, meal planning, and dietary advice',
    duration: '25-30 min',
    price: 449,
    icon: Activity,
  },
  {
    id: 'mental',
    name: 'Mental Wellness',
    description: 'Stress, anxiety, sleep issues, and mental health support',
    duration: '30-45 min',
    price: 499,
    icon: Activity,
  },
];

// DOCTOR PROFILES
const doctors = [
  {
    name: 'Dr. Priya Sharma',
    specialty: 'General Physician',
    experience: '8 years',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop',
    rating: 4.9,
    consults: 1250,
  },
  {
    name: 'Dr. Rahul Mehta',
    specialty: 'Dermatologist',
    experience: '12 years',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop',
    rating: 4.8,
    consults: 980,
  },
  {
    name: 'Dr. Anjali Patel',
    specialty: 'Pediatrician',
    experience: '10 years',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop',
    rating: 4.9,
    consults: 1500,
  },
];

// HOW IT WORKS STEPS
const steps = [
  {
    number: '01',
    title: 'Select Service',
    description: 'Choose the type of consultation you need',
  },
  {
    number: '02',
    title: 'Pick Time Slot',
    description: 'Select a convenient date and time',
  },
  {
    number: '03',
    title: 'Consult Doctor',
    description: 'Meet with our certified doctors via video or in-store',
  },
  {
    number: '04',
    title: 'Get Prescription',
    description: 'Receive digital prescription and follow-up care',
  },
];

// FACILITIES ICONS
const facilities = [
  { icon: Video, name: 'Video Consultation' },
  { icon: Calendar, name: 'Easy Scheduling' },
  { icon: FileText, name: 'Digital Prescriptions' },
  { icon: Clock, name: 'Quick Appointments' },
];

export default function ClinicPage() {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM'];
  const dates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i + 1);
    return date.toISOString().split('T')[0];
  });

  const handleBookAppointment = () => {
    if (selectedService && selectedDate && selectedTime) {
      alert(`Appointment booked for ${selectedService} on ${selectedDate} at ${selectedTime}`);
    } else {
      alert('Please select service, date and time');
    }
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
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&h=600&fit=crop"
              alt="Clinic"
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
                <span className="text-alabaster">Minute Clinic</span>
              </div>

              {/* HERO CONTENT */}
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-olive/20">
                  <Stethoscope className="h-6 w-6 text-olive" />
                </div>
                <h1 className="font-display text-4xl font-medium text-alabaster md:text-5xl">
                  Minute Clinic
                </h1>
              </div>
              <p className="mt-4 max-w-xl text-lg text-alabaster/70">
                Quick consultations with certified doctors. No appointment needed for walk-ins, or book online for convenience.
              </p>

              {/* FACILITIES TAGS */}
              <div className="mt-8 flex flex-wrap gap-4">
                {facilities.map((facility) => {
                  const Icon = facility.icon;
                  return (
                    <div
                      key={facility.name}
                      className="flex items-center gap-2 rounded-full bg-alabaster/10 px-4 py-2"
                    >
                      <Icon className="h-4 w-4 text-olive" />
                      <span className="text-sm text-alabaster">{facility.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* HOW IT WORKS SECTION */}
        <div className="luxury-shell px-4 py-12 md:px-8 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="font-display text-2xl font-medium text-charcoal md:text-3xl">
              How It Works
            </h2>
          </motion.div>

          {/* STEPS GRID */}
          <div className="grid gap-6 md:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative rounded-2xl border border-stone/30 bg-alabaster p-6"
              >
                <span className="font-display text-4xl font-bold text-olive/30">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-lg font-medium text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal-muted">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CONSULTATION TYPES SECTION */}
        <div className="bg-bone/30 py-12 md:py-16">
          <div className="luxury-shell px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="font-display text-2xl font-medium text-charcoal md:text-3xl">
                Select Consultation Type
              </h2>
              <p className="mt-2 text-charcoal-muted">
                Choose the type of consultation you need
              </p>
            </motion.div>

            {/* SERVICE CARDS GRID */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.button
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    onClick={() => setSelectedService(service.id)}
                    className={`flex items-start gap-4 rounded-2xl border p-6 text-left transition-all ${
                      selectedService === service.id
                        ? 'border-olive bg-olive/5'
                        : 'border-stone/30 bg-alabaster hover:border-stone'
                    }`}
                  >
                    {/* SERVICE ICON */}
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bone/60">
                      <Icon className="h-6 w-6 text-charcoal" />
                    </div>

                    {/* SERVICE INFO */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display text-lg font-medium text-charcoal">
                          {service.name}
                        </h3>
                        {selectedService === service.id && (
                          <CheckCircle className="h-5 w-5 text-olive" />
                        )}
                      </div>
                      <p className="mt-1 text-sm text-charcoal-muted">{service.description}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-3 text-xs text-charcoal-muted">
                          <Clock className="h-3 w-3" />
                          {service.duration}
                        </div>
                        <span className="font-display text-lg font-semibold text-charcoal">
                          ₹{service.price}
                        </span>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* APPOINTMENT BOOKING SECTION */}
        {selectedService && (
          <div className="luxury-shell px-4 py-12 md:px-8 md:py-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-stone/30 bg-alabaster p-8"
            >
              <h3 className="font-display text-xl font-medium text-charcoal">
                Book Your Appointment
              </h3>

              {/* DATE SELECTOR */}
              <div className="mt-8">
                <p className="mb-4 text-sm font-medium text-charcoal">Select Date</p>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {dates.map((date) => {
                    const dateObj = new Date(date);
                    const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
                    const dayNum = dateObj.getDate();
                    return (
                      <button
                        key={date}
                        onClick={() => setSelectedDate(date)}
                        className={`flex flex-col items-center justify-center rounded-xl border px-4 py-3 transition-all ${
                          selectedDate === date
                            ? 'border-olive bg-olive text-alabaster'
                            : 'border-stone/30 text-charcoal-muted hover:border-olive'
                        }`}
                      >
                        <span className="text-xs font-medium">{dayName}</span>
                        <span className="text-lg font-semibold">{dayNum}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* TIME SELECTOR */}
              <div className="mt-8">
                <p className="mb-4 text-sm font-medium text-charcoal">Select Time</p>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`rounded-lg border py-2 text-sm transition-all ${
                        selectedTime === time
                          ? 'border-olive bg-olive text-alabaster'
                          : 'border-stone/30 text-charcoal-muted hover:border-olive'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* CONFIRM BUTTON */}
              <button
                onClick={handleBookAppointment}
                className="mt-8 w-full rounded-full bg-charcoal py-4 text-sm font-semibold uppercase tracking-[0.15em] text-alabaster transition-all hover:bg-olive"
              >
                Confirm Appointment
              </button>
            </motion.div>
          </div>
        )}

        {/* DOCTORS SECTION */}
        <div className="bg-bone/30 py-12 md:py-16">
          <div className="luxury-shell px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="font-display text-2xl font-medium text-charcoal md:text-3xl">
                Our Expert Doctors
              </h2>
              <p className="mt-2 text-charcoal-muted">
                Consult with certified healthcare professionals
              </p>
            </motion.div>

            {/* DOCTORS GRID */}
            <div className="grid gap-6 md:grid-cols-3">
              {doctors.map((doctor, index) => (
                <motion.div
                  key={doctor.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl border border-stone/30 bg-alabaster p-6"
                >
                  {/* DOCTOR IMAGE */}
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-bone/30">
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>

                  {/* DOCTOR INFO */}
                  <div className="mt-4">
                    <h3 className="font-display text-lg font-medium text-charcoal">
                      {doctor.name}
                    </h3>
                    <p className="text-sm text-charcoal-muted">{doctor.specialty}</p>
                    <p className="mt-2 text-xs text-charcoal-muted">{doctor.experience} experience</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-semibold text-olive">★ {doctor.rating}</span>
                      </div>
                      <span className="text-xs text-charcoal-muted">{doctor.consults}+ consults</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* LOCATION CTA SECTION */}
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
                  Need Immediate Care?
                </h3>
                <p className="mt-4 text-charcoal-muted">
                  Visit our Minute Clinic for walk-in consultations. No appointment needed for basic healthcare needs.
                </p>
                {/* CONTACT INFO */}
                <div className="mt-8 flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-olive" />
                    <span className="text-sm text-charcoal">Find nearest location</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-5 w-5 text-olive" />
                    <span className="text-sm text-charcoal">Call 1800-XXX-XXXX</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <button className="rounded-full bg-charcoal px-8 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-alabaster transition-all hover:bg-olive">
                  Find Nearest Clinic
                </button>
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