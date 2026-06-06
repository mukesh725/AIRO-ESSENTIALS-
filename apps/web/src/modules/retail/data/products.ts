export type Product = {
  slug: string;
  name: string;
  category: "Spice" | "Pantry" | "Bakery";
  price: string;
  pricePaise: number;
  image: {
    src: string;
    alt: string;
  };
  origin: string;
  harvest: string;
  note: string;
  story: string;
  wellnessPairing: string;
  rarity: "Collective early access" | "Daily reserve" | "Limited harvest";
};

export const products: Product[] = [
  {
    slug: "alleppey-turmeric",
    name: "Alleppey Turmeric",
    category: "Spice",
    price: "₹1,500",
    pricePaise: 150000,
    image: {
      src: "/images/products/alleppey-turmeric.svg",
      alt: "A quiet still life of Alleppey turmeric powder in a shallow stone bowl"
    },
    origin: "Kerala, India",
    harvest: "Single-origin rhizomes, sun-cured in small batches",
    note: "Golden, resinous, quietly peppered.",
    story:
      "Sourced from a family grower outside Alleppey, this turmeric is cured on woven mats and stone-ground only after the monsoon humidity lifts. Its depth comes from slow drying rather than aggressive roasting.",
    wellnessPairing: "Inflammation consult with MinuteClinic",
    rarity: "Collective early access"
  },
  {
    slug: "kashmiri-saffron",
    name: "Kashmiri Saffron",
    category: "Spice",
    price: "₹3,500",
    pricePaise: 350000,
    image: {
      src: "/images/products/kashmiri-saffron.svg",
      alt: "Kashmiri saffron strands in a glass vial with a restrained alabaster backdrop"
    },
    origin: "Pampore, Kashmir",
    harvest: "Hand-separated crimson stigmas",
    note: "Honeyed hay, rose, and mineral warmth.",
    story:
      "Collected at dawn during a brief autumn flowering window, these strands are selected for deep color and a lingering floral finish. Each vial traces back to a cooperative preserving traditional Pampore cultivation.",
    wellnessPairing: "Sleep and stress consult",
    rarity: "Limited harvest"
  },
  {
    slug: "mangalore-ghee",
    name: "Mangalore Cultured Ghee",
    category: "Pantry",
    price: "₹2,000",
    pricePaise: 200000,
    image: {
      src: "/images/products/mangalore-ghee.svg",
      alt: "A ceramic jar of cultured ghee with a brass spoon"
    },
    origin: "Karnataka, India",
    harvest: "Slow-cultured butter, bronze-kettle clarified",
    note: "Nutty, clean, and luminous.",
    story:
      "This ghee begins with cultured cream from small coastal dairies and is clarified in shallow kettles for a delicate toasted finish. It is made for finishing rice, bakery laminations, and ritual cooking.",
    wellnessPairing: "Metabolic health consult",
    rarity: "Daily reserve"
  },
  {
    slug: "cardamom-croissant",
    name: "Cardamom Jaggery Croissant",
    category: "Bakery",
    price: "₹750",
    pricePaise: 75000,
    image: {
      src: "/images/products/cardamom-croissant.svg",
      alt: "A cardamom jaggery croissant on a minimal bakery plate"
    },
    origin: "AIRO Bakery Atelier",
    harvest: "Baked at 7:00 AM and 3:00 PM",
    note: "French lamination, Indian soul.",
    story:
      "A restrained fusion pastry folded with cultured butter, jaggery glass, and freshly cracked green cardamom. The reserve list protects the bake from overproduction and keeps the crumb at its peak.",
    wellnessPairing: "Concierge chai pairing",
    rarity: "Daily reserve"
  }
];

export const featuredProduct = products[0];
