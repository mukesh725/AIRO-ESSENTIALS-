/*
================================================================================
PHARMACY PAGE CONTENT - Edit everything here!
================================================================================
Just change the text, images, medicines, and settings below.
No coding knowledge needed - just edit the values.
================================================================================
*/

// PAGE SETTINGS
export const pharmacyPageContent = {
  // Hero section
  hero: {
    // Breadcrumb text
    breadcrumb: "Pharmacy",

    // Icon (use: Pill, TestTube, HeartPulse, etc.)
    icon: "Pill",

    // Main title
    title: "Pharmacy",

    // Description
    description: "Get your medicines delivered to your doorstep. Upload prescription or browse OTC products.",

    // Background image
    backgroundImage: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1200&h=600&fit=crop",
  },

  // Services offered (4 cards)
  services: [
    {
      icon: "FileText",
      title: "Upload Prescription",
      description: "Upload your prescription and we'll arrange your medicines",
    },
    {
      icon: "Clock",
      title: "24/7 Pharmacy",
      description: "Round-the-clock pharmacy services for your needs",
    },
    {
      icon: "Truck",
      title: "Home Delivery",
      description: "Free delivery on orders above ₹300",
    },
    {
      icon: "Shield",
      title: "Certified Pharmacists",
      description: "Expert guidance from qualified pharmacists",
    },
  ],

  // Products section
  productsSection: {
    // Section title
    title: "Medicines & Health Products",

    // Section description
    description: "Browse our collection of genuine medicines and health products",

    // Link to all products
    viewAllLink: "/shop",
    viewAllText: "View all products",

    // Search placeholder
    searchPlaceholder: "Search medicines...",
  },

  // Medicine categories (tabs)
  categories: ["All", "Pain Relief", "Digestive", "Allergy", "Supplements", "Cardiac", "Diabetes"],

  // All medicines - ADD OR EDIT HERE
  medicines: [
    {
      id: "crocin-500",
      name: "Crocin 500mg",
      description: "Pain relief & fever reducer",
      price: 30,
      category: "Pain Relief",
      inStock: true,
      requiresPrescription: false,
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
    },
    {
      id: "combiflam",
      name: "Combiflam",
      description: "Pain & inflammation relief",
      price: 45,
      category: "Pain Relief",
      inStock: true,
      requiresPrescription: false,
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
    },
    {
      id: "omez-20",
      name: "Omez 20mg",
      description: "Acid reducer for acidity",
      price: 65,
      category: "Digestive",
      inStock: true,
      requiresPrescription: false,
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
    },
    {
      id: "montair-lc",
      name: "Montair LC",
      description: "Allergy & cold relief",
      price: 120,
      category: "Allergy",
      inStock: true,
      requiresPrescription: false,
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
    },
    {
      id: "neurobion",
      name: "Neurobion Forte",
      description: "Vitamin B complex supplement",
      price: 35,
      category: "Supplements",
      inStock: true,
      requiresPrescription: false,
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
    },
    {
      id: "shelcal",
      name: "Shelcal 500",
      description: "Calcium supplement",
      price: 95,
      category: "Supplements",
      inStock: true,
      requiresPrescription: false,
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
    },
    {
      id: "aspirin",
      name: "Aspirin 75mg",
      description: "Blood thinner & pain relief",
      price: 25,
      category: "Cardiac",
      inStock: true,
      requiresPrescription: true,
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
    },
    {
      id: "metformin",
      name: "Metformin 500mg",
      description: "Diabetes management",
      price: 55,
      category: "Diabetes",
      inStock: true,
      requiresPrescription: true,
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
    },
  ],

  // No results message
  noResultsText: "No medicines found",

  // Prescription upload section
  uploadSection: {
    // Title
    headline: "Have a Prescription?",

    // Description
    description: "Upload your prescription and our pharmacists will prepare your medicines. We'll contact you for verification.",

    // Button text
    buttonText: "Upload Prescription",

    // Dropzone text
    dropzoneTitle: "Drag & drop your prescription here",
    dropzoneSubtitle: "Supports PDF, JPG, PNG",
  },
};

// How to add a new medicine:
// {
//   id: "medicine-id",              // Unique ID (no spaces)
//   name: "Medicine Name",         // Display name
//   description: "What it treats", // Short description
//   price: 30,                     // Price in rupees
//   category: "Category Name",    // Category from categories list
//   inStock: true,                // Available (true/false)
//   requiresPrescription: false,   // Needs doctor prescription (true/false)
//   image: "https://...",         // Image URL
// }