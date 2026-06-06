/*
================================================================================
SHOP PAGE CONTENT - Edit everything here!
================================================================================
Just change the text, images, products, and settings below.
No coding knowledge needed - just edit the values.
================================================================================
*/

// PAGE SETTINGS
export const shopPageContent = {
  // Page title
  pageTitle: "Shop All",

  // Page description
  pageDescription: "Browse our curated selection of fresh groceries, organic produce, and wellness products.",

  // Search placeholder
  searchPlaceholder: "Search products...",

  // "All Products" button text
  allProductsText: "All Products",

  // Products found text (don't change {count} - it's automatic)
  productsFoundText: "{count} products found",

  // No results message
  noResultsMessage: "No products found",
  clearFiltersText: "Clear filters",

  // Category label
  categoriesLabel: "Categories",

  // Add to cart button
  addToCartText: "Add",

  // Discount percentage text
  discountText: "% OFF",
};

// PRODUCT CATEGORIES
export const shopCategories = [
  {
    name: "Fresh Produce",
    slug: "fresh-produce",
    icon: "Leaf",
    description: "Organic fruits & vegetables sourced directly from farms",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&h=400&fit=crop",
  },
  {
    name: "Dairy & Eggs",
    slug: "dairy-eggs",
    icon: "Milk",
    description: "Fresh milk, cheese, yogurt & farm eggs",
    image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=600&h=400&fit=crop",
  },
  {
    name: "Meat & Seafood",
    slug: "meat-seafood",
    icon: "Beef",
    description: "Fresh cuts, poultry & seafood delivered daily",
    image: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=600&h=400&fit=crop",
  },
  {
    name: "Bakery",
    slug: "bakery",
    icon: "Croissant",
    description: "Freshly baked breads, pastries & artisanal goods",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=400&fit=crop",
  },
  {
    name: "Pantry Staples",
    slug: "pantry-staples",
    icon: "Package",
    description: "Grains, spices, oils & everyday essentials",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=400&fit=crop",
  },
  {
    name: "Beverages",
    slug: "beverages",
    icon: "CupSoda",
    description: "Organic juices, smoothies & health drinks",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&h=400&fit=crop",
  },
  {
    name: "Snacks & Healthy",
    slug: "snacks-healthy",
    icon: "Cookie",
    description: "Healthy snacks, nuts & guilt-free treats",
    image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=600&h=400&fit=crop",
  },
  {
    name: "Supplements",
    slug: "supplements",
    icon: "Pill",
    description: "Vitamins, minerals & wellness supplements",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=400&fit=crop",
  },
];

// ALL PRODUCTS - Add, remove, or edit products here
export const shopProducts = [
  // === FRESH PRODUCE ===
  {
    id: "organic-banana",
    name: "Organic Banana",
    description: "Farm-fresh organic bananas, naturally sweet and perfect for smoothies or snacking. Sourced from certified organic farms.",
    price: 45,
    originalPrice: 55,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&h=600&fit=crop",
    category: "Fresh Produce",
    categorySlug: "fresh-produce",
    inStock: true,
    unit: "dozen",
    badges: ["Organic", "Farm Fresh"],
    origin: "Madhya Pradesh",
  },
  {
    id: "organic-spinach",
    name: "Organic Spinach",
    description: "Fresh organic spinach leaves, rich in iron and vitamins. Perfect for salads, smoothies, or cooking.",
    price: 35,
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&h=600&fit=crop",
    category: "Fresh Produce",
    categorySlug: "fresh-produce",
    inStock: true,
    unit: "bunch",
    badges: ["Organic", "Local"],
    origin: "Punjab",
  },
  {
    id: "avocado",
    name: "Ripe Avocado",
    description: "Perfectly ripened Hass avocados, creamy and ready to eat. Rich in healthy fats and perfect for guacamole.",
    price: 89,
    originalPrice: 120,
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=600&h=600&fit=crop",
    category: "Fresh Produce",
    categorySlug: "fresh-produce",
    inStock: true,
    unit: "piece",
    badges: ["Premium", "Ripe"],
    origin: "Kerala",
  },
  {
    id: "mixed-berries",
    name: "Mixed Berries Pack",
    description: "A curated mix of fresh strawberries, blueberries, and raspberries. Antioxidant-rich and perfect for breakfast.",
    price: 249,
    image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=600&h=600&fit=crop",
    category: "Fresh Produce",
    categorySlug: "fresh-produce",
    inStock: true,
    unit: "250g",
    badges: ["Fresh", "Seasonal"],
    origin: "Himachal Pradesh",
  },

  // === DAIRY & EGGS ===
  {
    id: "farm-fresh-milk",
    name: "Farm Fresh Milk",
    description: "Pure, unhomogenized milk from grass-fed cows. Rich in calcium and natural probiotics. No preservatives.",
    price: 75,
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b962e?w=600&h=600&fit=crop",
    category: "Dairy & Eggs",
    categorySlug: "dairy-eggs",
    inStock: true,
    unit: "1 liter",
    badges: ["Farm Fresh", "No Preservatives"],
    origin: "Maharashtra",
  },
  {
    id: "organic-eggs",
    name: "Organic Farm Eggs",
    description: "Free-range organic eggs from happy hens. Rich in omega-3 and vitamin D. Perfect for breakfast.",
    price: 180,
    image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=600&h=600&fit=crop",
    category: "Dairy & Eggs",
    categorySlug: "dairy-eggs",
    inStock: true,
    unit: "12 pieces",
    badges: ["Free Range", "Organic"],
    origin: "Punjab",
  },
  {
    id: "greek-yogurt",
    name: "Greek Yogurt",
    description: "Creamy, high-protein Greek yogurt made the traditional way. Probiotic-rich and perfect for smoothies or parfaits.",
    price: 120,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=600&fit=crop",
    category: "Dairy & Eggs",
    categorySlug: "dairy-eggs",
    inStock: true,
    unit: "500g",
    badges: ["High Protein", "Probiotic"],
    origin: "Maharashtra",
  },
  {
    id: "paneer-fresh",
    name: "Fresh Paneer",
    description: "Soft, fresh cottage cheese made from pure milk. Perfect for curries, salads, or grilling.",
    price: 165,
    image: "https://images.unsplash.com/photo-1559561853-08451507cbe7?w=600&h=600&fit=crop",
    category: "Dairy & Eggs",
    categorySlug: "dairy-eggs",
    inStock: true,
    unit: "500g",
    badges: ["Fresh", "Pure"],
    origin: "Delhi NCR",
  },

  // === MEAT & SEAFOOD ===
  {
    id: "chicken-breast",
    name: "Chicken Breast",
    description: "Boneless, skinless chicken breast from antibiotic-free birds. Lean protein perfect for fitness enthusiasts.",
    price: 299,
    originalPrice: 350,
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&h=600&fit=crop",
    category: "Meat & Seafood",
    categorySlug: "meat-seafood",
    inStock: true,
    unit: "1 kg",
    badges: ["Antibiotic Free", "Lean Protein"],
    origin: "Haryana",
  },
  {
    id: "salmon-fillet",
    name: "Atlantic Salmon Fillet",
    description: "Premium quality salmon fillet, rich in omega-3 fatty acids. Perfect for grilling or baking.",
    price: 899,
    image: "https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=600&h=600&fit=crop",
    category: "Meat & Seafood",
    categorySlug: "meat-seafood",
    inStock: true,
    unit: "500g",
    badges: ["Premium", "Rich in Omega-3"],
    origin: "Kerala",
  },
  {
    id: "mutton-curry-cut",
    name: "Mutton Curry Cut",
    description: "Premium mutton pieces perfect for curries and biryanis. Tender and flavorful from grass-fed goats.",
    price: 549,
    image: "https://images.unsplash.com/photo-1511690656952-34342d5c2895?w=600&h=600&fit=crop",
    category: "Meat & Seafood",
    categorySlug: "meat-seafood",
    inStock: true,
    unit: "1 kg",
    badges: ["Premium", "Grass Fed"],
    origin: "Rajasthan",
  },

  // === BAKERY ===
  {
    id: "sourdough-bread",
    name: "Artisan Sourdough",
    description: "Hand-crafted sourdough bread with a crispy crust and soft, airy interior. Naturally fermented for 24 hours.",
    price: 120,
    image: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=600&h=600&fit=crop",
    category: "Bakery",
    categorySlug: "bakery",
    inStock: true,
    unit: "400g",
    badges: ["Artisan", "Fermented"],
    origin: "Mumbai",
  },
  {
    id: "multigrain-bread",
    name: "Multigrain Bread",
    description: "Hearty multigrain bread packed with oats, flax, and seeds. High fiber and perfect for toast.",
    price: 85,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=600&fit=crop",
    category: "Bakery",
    categorySlug: "bakery",
    inStock: true,
    unit: "400g",
    badges: ["High Fiber", "Whole Grain"],
    origin: "Mumbai",
  },
  {
    id: "croissants",
    name: "Butter Croissants",
    description: "Flaky, buttery croissants baked fresh every morning. Perfect for breakfast or afternoon tea.",
    price: 60,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=600&fit=crop",
    category: "Bakery",
    categorySlug: "bakery",
    inStock: true,
    unit: "piece",
    badges: ["Fresh Baked", "Butter"],
    origin: "Mumbai",
  },

  // === PANTRY STAPLES ===
  {
    id: "basmati-rice",
    name: "Premium Basmati Rice",
    description: "Aged basmati rice with long, fluffy grains. Perfect for biryanis and pulao. Aged for 2 years.",
    price: 399,
    originalPrice: 450,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=600&fit=crop",
    category: "Pantry Staples",
    categorySlug: "pantry-staples",
    inStock: true,
    unit: "5 kg",
    badges: ["Aged", "Premium"],
    origin: "Punjab",
  },
  {
    id: "extra-virgin-olive",
    name: "Extra Virgin Olive Oil",
    description: "Cold-pressed extra virgin olive oil from Mediterranean olives. Perfect for salads and cooking.",
    price: 650,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&h=600&fit=crop",
    category: "Pantry Staples",
    categorySlug: "pantry-staples",
    inStock: true,
    unit: "500ml",
    badges: ["Cold Pressed", "Imported"],
    origin: "Italy",
  },
  {
    id: "turmeric-powder",
    name: "Organic Turmeric Powder",
    description: "Pure organic turmeric powder with high curcumin content. Perfect for curries and golden milk.",
    price: 189,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&h=600&fit=crop",
    category: "Pantry Staples",
    categorySlug: "pantry-staples",
    inStock: true,
    unit: "200g",
    badges: ["Organic", "High Curcumin"],
    origin: "Kerala",
  },
  {
    id: "ghee",
    name: "Desi Cow Ghee",
    description: "Pure ghee made from grass-fed cow milk using traditional bilona method. Rich and aromatic.",
    price: 850,
    image: "https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?w=600&h=600&fit=crop",
    category: "Pantry Staples",
    categorySlug: "pantry-staples",
    inStock: true,
    unit: "500ml",
    badges: ["Traditional", "Cow Ghee"],
    origin: "Rajasthan",
  },

  // === BEVERAGES ===
  {
    id: "cold-pressed-juice",
    name: "Cold Pressed Orange Juice",
    description: "100% pure cold-pressed orange juice with no added sugar or preservatives. Vitamin C rich.",
    price: 149,
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&h=600&fit=crop",
    category: "Beverages",
    categorySlug: "beverages",
    inStock: true,
    unit: "1 liter",
    badges: ["No Sugar", "Cold Pressed"],
    origin: "Maharashtra",
  },
  {
    id: "green-tea",
    name: "Organic Green Tea",
    description: "Premium organic green tea leaves, hand-picked from high-altitude gardens. Antioxidant rich.",
    price: 220,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=600&fit=crop",
    category: "Beverages",
    categorySlug: "beverages",
    inStock: true,
    unit: "100 bags",
    badges: ["Organic", "Antioxidant"],
    origin: "Assam",
  },
  {
    id: "almond-milk",
    name: "Unsweetened Almond Milk",
    description: "Creamy, plant-based almond milk with no added sugars. Perfect for smoothies and coffee.",
    price: 199,
    image: "https://images.unsplash.com/photo-1600788907416-456578634209?w=600&h=600&fit=crop",
    category: "Beverages",
    categorySlug: "beverages",
    inStock: true,
    unit: "1 liter",
    badges: ["Plant Based", "No Sugar"],
    origin: "Delhi NCR",
  },

  // === SNACKS & HEALTHY ===
  {
    id: "mixed-nuts",
    name: "Premium Mixed Nuts",
    description: "A healthy mix of almonds, walnuts, cashews, and raisins. Rich in protein and healthy fats.",
    price: 399,
    originalPrice: 450,
    image: "https://images.unsplash.com/photo-1599599810769-bcde5a45dd03?w=600&h=600&fit=crop",
    category: "Snacks & Healthy",
    categorySlug: "snacks-healthy",
    inStock: true,
    unit: "250g",
    badges: ["Premium", "High Protein"],
    origin: "California",
  },
  {
    id: "protein-bars",
    name: "Chocolate Protein Bars",
    description: "High-protein energy bars with natural ingredients. Perfect post-workout snack.",
    price: 120,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop",
    category: "Snacks & Healthy",
    categorySlug: "snacks-healthy",
    inStock: true,
    unit: "6 bars",
    badges: ["High Protein", "Natural"],
    origin: "India",
  },
  {
    id: "granola",
    name: "Honey Granola",
    description: "Crunchy granola with honey and dried fruits. Perfect for breakfast with yogurt or milk.",
    price: 249,
    image: "https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?w=600&h=600&fit=crop",
    category: "Snacks & Healthy",
    categorySlug: "snacks-healthy",
    inStock: true,
    unit: "400g",
    badges: ["Crunchy", "Natural Honey"],
    origin: "Himachal Pradesh",
  },

  // === SUPPLEMENTS ===
  {
    id: "multivitamin",
    name: "Daily Multivitamin",
    description: "Complete daily multivitamin with essential nutrients for overall health and immunity.",
    price: 599,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&fit=crop",
    category: "Supplements",
    categorySlug: "supplements",
    inStock: true,
    unit: "60 tablets",
    badges: ["Immunity", "Complete"],
    origin: "USA",
  },
  {
    id: "omega3",
    name: "Omega-3 Fish Oil",
    description: "Pure fish oil capsules rich in EPA and DHA for heart and brain health.",
    price: 449,
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600&h=600&fit=crop",
    category: "Supplements",
    categorySlug: "supplements",
    inStock: true,
    unit: "90 softgels",
    badges: ["Heart Health", "Pure"],
    origin: "Norway",
  },
  {
    id: "vitamin-d3",
    name: "Vitamin D3 Supplements",
    description: "High-potency vitamin D3 for bone health and immunity. Essential for Indian climate.",
    price: 349,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&fit=crop",
    category: "Supplements",
    categorySlug: "supplements",
    inStock: true,
    unit: "60 tablets",
    badges: ["Bone Health", "High Potency"],
    origin: "USA",
  },
];

// How to add a new product:
// {
//   id: "unique-product-id",        // Unique ID (no spaces)
//   name: "Product Name",           // Display name
//   description: "Description...",
//   price: 199,                    // Price in rupees
//   originalPrice: 299,            // Original price (optional - shows discount)
//   image: "https://...",          // Image URL
//   category: "Category Name",     // Category name
//   categorySlug: "category-slug", // Category URL slug
//   inStock: true,                // Available or not
//   unit: "1 kg",                 // Unit (e.g., "500g", "1 dozen")
//   badges: ["Tag1", "Tag2"],     // Optional tags
//   origin: "Origin",             // Optional origin
// }