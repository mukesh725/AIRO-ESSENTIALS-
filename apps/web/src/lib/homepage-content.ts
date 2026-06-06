/*
================================================================================
HOMEPAGE CONTENT - Edit everything here!
================================================================================
Just change the text, images, links, and buttons below.
No coding knowledge needed - just edit the values.
================================================================================
*/

// HERO SECTION - The first thing visitors see
export const heroSection = {
  // Small label above the main headline
  eyebrow: "Premium Health & Grocery",

  // Main headline (use <br> for line breaks)
  headline: `Fresh groceries.
  <br><span class="text-charcoal-muted">Integrated</span>
  <br>healthcare.`,

  // Sub-headline description
  description: "Your neighborhood grocery store with pharmacy, clinic, and diagnostics under one roof. Shop healthy, live better.",

  // First button (main call-to-action)
  primaryButton: {
    text: "Shop Groceries",
    link: "/shop",  // Where it goes when clicked
  },

  // Second button
  secondaryButton: {
    text: "Our Services",
    link: "#health-hub",
  },

  // Services shown below buttons (icon + label + description)
  services: [
    { icon: "ShoppingBag", label: "Grocery", desc: "Organic produce & pantry" },
    { icon: "Pill", label: "Pharmacy", desc: "Medicines & health" },
    { icon: "Stethoscope", label: "Clinic", desc: "Minute clinic" },
    { icon: "Scan", label: "Diagnostics", desc: "Lab tests" },
  ],

  // Images in the hero (4 images in a grid)
  images: [
    { src: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop", alt: "Fresh organic vegetables" },
    { src: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=400&h=400&fit=crop", alt: "Premium supplements" },
    { src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop", alt: "Healthy meal prep" },
    { src: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=400&h=400&fit=crop", alt: "Organic fruits" },
  ],

  // Stats shown in the image box
  stats: {
    number: "10,000+",
    label: "Organic Products",
  },
};

// BRAND POSITIONING SECTION - Philosophy and features
export const brandSection = {
  // Small label
  eyebrow: "Our Philosophy",

  // Main headline
  headline: `Food is the
  <br><span class="text-olive">first medicine.</span>`,

  // Description paragraph
  description: "At AIRO Essentials, we believe food and healthcare are inseparable. Shop for groceries, and your choices are informed by health data. Get a checkup, and your nutrition adapts. Everything connects.",

  // Tags shown below description
  tags: ["Farm to table", "Doctor-approved nutrition", "AI-personalized"],

  // Feature cards (4 features)
  features: [
    {
      icon: "Leaf",
      title: "Organic Foods",
      description: "Farm-fresh produce and ingredients sourced directly from trusted growers.",
    },
    {
      icon: "Heart",
      title: "Functional Nutrition",
      description: "Personalized nutrition plans powered by AI and expert guidance.",
    },
    {
      icon: "Shield",
      title: "Diagnostics Integration",
      description: "Seamless health insights that inform your daily wellness choices.",
    },
    {
      icon: "Sparkles",
      title: "Preventive Healthcare",
      description: "Proactive care that keeps you ahead of health concerns.",
    },
  ],

  // Bottom call-to-action box
  ctaBox: {
    headline: `One basket.
    <br><span class="text-sage">Complete wellness.</span>`,
    description: "Your grocery cart meets your health profile. Get personalized suggestions based on your diagnostics, lab results, and wellness goals.",
    tags: ["Personalized", "Connected", "Smart"],
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&h=400&fit=crop",
  },
};

// ECOSYSTEM GRID SECTION - 6 services
export const ecosystemSection = {
  // Section label
  eyebrow: "All Under One Roof",

  // Main headline
  headline: `Your complete
  <br><span class="text-charcoal-muted">health ecosystem.</span>`,

  // Description
  description: "From fresh groceries to pharmacy, clinic & diagnostics — everything you need for a healthy life, in one place.",

  // 6 service cards
  services: [
    {
      icon: "ShoppingBasket",
      title: "Healthy Grocery",
      description: "Organic produce, functional foods, wellness nutrition, pantry staples & fresh essentials",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=600&fit=crop",
      imageAlt: "Fresh organic vegetables and produce",
    },
    {
      icon: "Pill",
      title: "Pharmacy",
      description: "Prescription medicines, OTC drugs, health supplements & wellness products",
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&fit=crop",
      imageAlt: "Pharmacy medicines and supplements",
    },
    {
      icon: "Stethoscope",
      title: "Minute Clinic",
      description: "Quick consultations, health checks, minor treatments & preventive care",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=600&fit=crop",
      imageAlt: "Medical consultation",
    },
    {
      icon: "Scan",
      title: "Diagnostics",
      description: "Lab tests, health screenings, preventive diagnostics & blood work",
      image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=600&h=600&fit=crop",
      imageAlt: "Medical diagnostics and lab equipment",
    },
    {
      icon: "Sparkles",
      title: "Wellness Retail",
      description: "Premium wellness products, supplements, self-care & holistic health",
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=600&fit=crop",
      imageAlt: "Wellness and beauty products",
    },
    {
      icon: "Laptop",
      title: "Digital Health",
      description: "Telehealth, health records, AI recommendations & virtual care",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=600&fit=crop",
      imageAlt: "Digital health app on tablet",
    },
  ],
};

// EXPERIENCE SECTION - 4 steps
export const experienceSection = {
  // Section label
  eyebrow: "Your Journey",

  // Main headline
  headline: `From shopping to <span class="text-olive">better living.</span>`,

  // Description
  description: "A seamless journey where every step advances your wellness goals.",

  // 4 steps in the journey
  steps: [
    {
      step: "01",
      icon: "ShoppingBag",
      title: "Shop Mindfully",
      description: "Begin your journey in our curated healthy grocery space. Every product is selected for its nutritional value and wellness benefits.",
      highlight: "Organic produce, functional foods, wellness essentials",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop",
      imageAlt: "Fresh organic produce in grocery store",
    },
    {
      step: "02",
      icon: "ScanLine",
      title: "Gain Insights",
      description: "Advanced diagnostics provide a window into your health. Quick tests, comprehensive screenings, and preventive checks.",
      highlight: "Same-day results, actionable health data",
      image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&h=600&fit=crop",
      imageAlt: "Medical diagnostics and lab equipment",
    },
    {
      step: "03",
      icon: "BrainCircuit",
      title: "Receive Recommendations",
      description: "Our AI analyzes your shopping patterns and health data to deliver personalized nutrition and wellness recommendations.",
      highlight: "AI-powered, data-driven, tailored to you",
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&h=600&fit=crop",
      imageAlt: "Wellness and personalized nutrition",
    },
    {
      step: "04",
      icon: "HeartPulse",
      title: "Live Better",
      description: "Experience the power of integrated care. Your groceries, health insights, and wellness journey converge into lasting wellbeing.",
      highlight: "Seamless integration, lasting results",
      image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=800&h=600&fit=crop",
      imageAlt: "Healthy lifestyle and wellness",
    },
  ],
};

// METRICS SECTION - Statistics
export const metricsSection = {
  // Section label
  eyebrow: "Impact",

  // Main headline
  headline: `Numbers that <span class="text-olive">matter.</span>`,

  // Statistics (value = number, suffix = what's after like %, label = description)
  stats: [
    { value: 12000, suffix: "+", label: "Daily customer engagement" },
    { value: 6, suffix: "", label: "Integrated healthcare services" },
    { value: 85, suffix: "%", label: "Preventive care effectiveness" },
    { value: 50, suffix: "+", label: "Locations expanding globally" },
  ],

  // Bottom CTA box
  cta: {
    headline: `Ready to transform your
    <br><span class="text-sage">health journey?</span>`,
    description: "Join thousands who've already discovered the future of integrated wellness.",
    primaryButton: {
      text: "Get Started",
      link: "#essentials",
    },
    secondaryButton: {
      text: "Learn More",
      link: "#about",
    },
  },
};

// FOOTER CONTENT
export const footerContent = {
  // Brand tagline
  tagline: "Your complete health ecosystem. Fresh groceries, pharmacy, clinic & diagnostics — all under one roof.",

  // Shop links
  shopLinks: [
    { name: "All Products", link: "/shop" },
    { name: "Fresh Produce", link: "/shop?category=fresh-produce" },
    { name: "Dairy & Eggs", link: "/shop?category=dairy-eggs" },
    { name: "Pantry Staples", link: "/shop?category=pantry-staples" },
    { name: "Supplements", link: "/shop?category=supplements" },
  ],

  // Services links
  servicesLinks: [
    { name: "Pharmacy", link: "/pharmacy" },
    { name: "Minute Clinic", link: "/clinic" },
    { name: "Diagnostics", link: "/diagnostics" },
    { name: "Digital Health", link: "/digital-health" },
  ],

  // Company links
  companyLinks: [
    { name: "About Us", link: "/about" },
    { name: "Locations", link: "/locations" },
    { name: "Careers", link: "/careers" },
    { name: "Contact", link: "/contact" },
  ],
};