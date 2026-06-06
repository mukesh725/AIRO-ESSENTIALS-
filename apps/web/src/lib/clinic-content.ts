/*
================================================================================
CLINIC PAGE CONTENT - Edit everything here!
================================================================================
Just change the text, images, doctors, and settings below.
No coding knowledge needed - just edit the values.
================================================================================
*/

// PAGE SETTINGS
export const clinicPageContent = {
  // Hero section
  hero: {
    // Breadcrumb text
    breadcrumb: "Minute Clinic",

    // Icon (use: Stethoscope, Heart, Activity, etc.)
    icon: "Stethoscope",

    // Main title
    title: "Minute Clinic",

    // Description
    description: "Quick consultations with certified doctors. No appointment needed for walk-ins, or book online for convenience.",

    // Background image
    backgroundImage: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&h=600&fit=crop",

    // Feature tags (shown below description)
    features: [
      { icon: "Video", text: "Video Consultation" },
      { icon: "Calendar", text: "Easy Scheduling" },
      { icon: "FileText", text: "Digital Prescriptions" },
      { icon: "Clock", text: "Quick Appointments" },
    ],
  },

  // How it works section
  howItWorks: {
    // Section title
    title: "How It Works",

    // 4 steps
    steps: [
      {
        number: "01",
        title: "Select Service",
        description: "Choose the type of consultation you need",
      },
      {
        number: "02",
        title: "Pick Time Slot",
        description: "Select a convenient date and time",
      },
      {
        number: "03",
        title: "Consult Doctor",
        description: "Meet with our certified doctors via video or in-store",
      },
      {
        number: "04",
        title: "Get Prescription",
        description: "Receive digital prescription and follow-up care",
      },
    ],
  },

  // Consultation types section
  consultationSection: {
    // Section title
    title: "Select Consultation Type",

    // Section description
    description: "Choose the type of consultation you need",

    // 6 consultation types - EDIT OR ADD HERE
    services: [
      {
        id: "general",
        name: "General Consultation",
        description: "Common illnesses, fever, cold, cough, and general health concerns",
        duration: "15-20 min",
        price: 299,
        icon: "Stethoscope",
      },
      {
        id: "skin",
        name: "Skin & Hair Care",
        description: "Acne, rashes, eczema, hair fall, and skin conditions",
        duration: "20-25 min",
        price: 399,
        icon: "Activity",
      },
      {
        id: "child",
        name: "Child Health",
        description: "Pediatric consultations, vaccinations guidance, and childhood issues",
        duration: "20-30 min",
        price: 349,
        icon: "Heart",
      },
      {
        id: "women",
        name: "Women's Health",
        description: "PCOS, menstrual health, pregnancy guidance, and menopause",
        duration: "20-25 min",
        price: 399,
        icon: "Heart",
      },
      {
        id: "nutrition",
        name: "Nutrition & Diet",
        description: "Weight management, meal planning, and dietary advice",
        duration: "25-30 min",
        price: 449,
        icon: "Activity",
      },
      {
        id: "mental",
        name: "Mental Wellness",
        description: "Stress, anxiety, sleep issues, and mental health support",
        duration: "30-45 min",
        price: 499,
        icon: "Activity",
      },
    ],
  },

  // Appointment booking section
  bookingSection: {
    // Title
    title: "Book Your Appointment",

    // Labels
    dateLabel: "Select Date",
    timeLabel: "Select Time",

    // Button
    confirmButton: "Confirm Appointment",

    // Time slots - EDIT THESE
    timeSlots: ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM"],
  },

  // Doctors section
  doctorsSection: {
    // Section title
    title: "Our Expert Doctors",

    // Section description
    description: "Consult with certified healthcare professionals",

    // Doctor profiles - EDIT OR ADD HERE
    doctors: [
      {
        name: "Dr. Priya Sharma",
        specialty: "General Physician",
        experience: "8 years",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop",
        rating: 4.9,
        consults: 1250,
      },
      {
        name: "Dr. Rahul Mehta",
        specialty: "Dermatologist",
        experience: "12 years",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop",
        rating: 4.8,
        consults: 980,
      },
      {
        name: "Dr. Anjali Patel",
        specialty: "Pediatrician",
        experience: "10 years",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop",
        rating: 4.9,
        consults: 1500,
      },
    ],
  },

  // CTA section (find nearest clinic)
  ctaSection: {
    // Title
    headline: "Need Immediate Care?",

    // Description
    description: "Visit our Minute Clinic for walk-in consultations. No appointment needed for basic healthcare needs.",

    // Contact info
    locationText: "Find nearest location",
    phoneText: "Call 1800-XXX-XXXX",

    // Button
    buttonText: "Find Nearest Clinic",
  },
};

// How to add a new consultation type:
// {
//   id: "service-id",              // Unique ID
//   name: "Service Name",          // Display name
//   description: "Description...", // What it helps with
//   duration: "15-20 min",        // How long
//   price: 299,                   // Price in rupees
//   icon: "Stethoscope",         // Icon name
// }

// How to add a new doctor:
// {
//   name: "Dr. Name",             // Doctor's name
//   specialty: "Specialization",  // What they specialize in
//   experience: "8 years",        // Years of experience
//   image: "https://...",         // Photo URL
//   rating: 4.9,                  // Rating (out of 5)
//   consults: 1250,               // Number of consultations
// }

// How to change time slots:
// Just edit the timeSlots array in bookingSection:
// timeSlots: ["09:00 AM", "10:00 AM", "11:00 AM", ...]