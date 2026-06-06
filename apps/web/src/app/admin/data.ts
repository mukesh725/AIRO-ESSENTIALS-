// Admin Dashboard Data Types and Mock Data

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  shippingAddress: string;
  paymentMethod: string;
  trackingNumber?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  image: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  joinDate: string;
  lastOrder: string;
  address: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  categorySlug: string;
  inStock: boolean;
  stock: number;
  unit: string;
  badges?: string[];
  origin?: string;
  sales: number;
}

export interface Shipping {
  id: string;
  orderId: string;
  carrier: string;
  trackingNumber: string;
  status: 'pending' | 'picked_up' | 'in_transit' | 'out_for_delivery' | 'delivered';
  estimatedDelivery: string;
  currentLocation: string;
  events: ShippingEvent[];
}

export interface ShippingEvent {
  status: string;
  location: string;
  timestamp: string;
}

// Mock Orders Data
export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'Rahul Sharma',
    customerEmail: 'rahul.sharma@email.com',
    customerPhone: '+91 98765 43210',
    items: [
      { productId: 'organic-banana', name: 'Organic Banana', quantity: 2, price: 45, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=100&h=100&fit=crop' },
      { productId: 'farm-fresh-milk', name: 'Farm Fresh Milk', quantity: 3, price: 75, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=100&h=100&fit=crop' },
    ],
    total: 315,
    status: 'pending',
    createdAt: '2024-01-15T10:30:00Z',
    shippingAddress: '42, MG Road, Mumbai 400001',
    paymentMethod: 'UPI',
  },
  {
    id: 'ORD-002',
    customerName: 'Priya Patel',
    customerEmail: 'priya.patel@email.com',
    customerPhone: '+91 98765 12345',
    items: [
      { productId: 'salmon-fillet', name: 'Atlantic Salmon Fillet', quantity: 1, price: 899, image: 'https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=100&h=100&fit=crop' },
      { productId: 'greek-yogurt', name: 'Greek Yogurt', quantity: 2, price: 120, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=100&h=100&fit=crop' },
    ],
    total: 1139,
    status: 'processing',
    createdAt: '2024-01-14T14:20:00Z',
    shippingAddress: '15, Linking Road, Bandra, Mumbai 400050',
    paymentMethod: 'Card',
  },
  {
    id: 'ORD-003',
    customerName: 'Amit Kumar',
    customerEmail: 'amit.kumar@email.com',
    customerPhone: '+91 99887 76655',
    items: [
      { productId: 'sourdough-bread', name: 'Artisan Sourdough', quantity: 1, price: 120, image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=100&h=100&fit=crop' },
      { productId: 'croissants', name: 'Butter Croissants', quantity: 4, price: 60, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=100&h=100&fit=crop' },
      { productId: 'cold-pressed-juice', name: 'Cold Pressed Orange Juice', quantity: 2, price: 149, image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=100&h=100&fit=crop' },
    ],
    total: 638,
    status: 'shipped',
    createdAt: '2024-01-13T09:15:00Z',
    shippingAddress: '78, Marine Drive, Mumbai 400020',
    paymentMethod: 'UPI',
    trackingNumber: 'AIR123456789',
  },
  {
    id: 'ORD-004',
    customerName: 'Sneha Reddy',
    customerEmail: 'sneha.reddy@email.com',
    customerPhone: '+91 91234 56789',
    items: [
      { productId: 'multivitamin', name: 'Daily Multivitamin', quantity: 2, price: 599, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&h=100&fit=crop' },
      { productId: 'omega3', name: 'Omega-3 Fish Oil', quantity: 1, price: 449, image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=100&h=100&fit=crop' },
    ],
    total: 1647,
    status: 'delivered',
    createdAt: '2024-01-10T16:45:00Z',
    shippingAddress: '203, Banjara Hills, Hyderabad 500034',
    paymentMethod: 'Card',
    trackingNumber: 'AIR987654321',
  },
  {
    id: 'ORD-005',
    customerName: 'Vikram Singh',
    customerEmail: 'vikram.singh@email.com',
    customerPhone: '+91 98765 11111',
    items: [
      { productId: 'chicken-breast', name: 'Chicken Breast', quantity: 2, price: 299, image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=100&h=100&fit=crop' },
      { productId: 'basmati-rice', name: 'Premium Basmati Rice', quantity: 1, price: 399, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=100&h=100&fit=crop' },
    ],
    total: 997,
    status: 'cancelled',
    createdAt: '2024-01-12T11:00:00Z',
    shippingAddress: '56, JP Nagar, Bangalore 560078',
    paymentMethod: 'UPI',
  },
  {
    id: 'ORD-006',
    customerName: 'Anjali Gupta',
    customerEmail: 'anjali.gupta@email.com',
    customerPhone: '+91 99887 65432',
    items: [
      { productId: 'avocado', name: 'Ripe Avocado', quantity: 4, price: 89, image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=100&h=100&fit=crop' },
      { productId: 'mixed-berries', name: 'Mixed Berries Pack', quantity: 1, price: 249, image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=100&h=100&fit=crop' },
      { productId: 'almond-milk', name: 'Unsweetened Almond Milk', quantity: 2, price: 199, image: 'https://images.unsplash.com/photo-1600788907416-456578634209?w=100&h=100&fit=crop' },
    ],
    total: 915,
    status: 'pending',
    createdAt: '2024-01-15T15:20:00Z',
    shippingAddress: '89, Koramangala, Bangalore 560034',
    paymentMethod: 'Card',
  },
  {
    id: 'ORD-007',
    customerName: 'Rohit Mehta',
    customerEmail: 'rohit.mehta@email.com',
    customerPhone: '+91 91234 99999',
    items: [
      { productId: 'ghee', name: 'Desi Cow Ghee', quantity: 2, price: 850, image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?w=100&h=100&fit=crop' },
    ],
    total: 1700,
    status: 'processing',
    createdAt: '2024-01-14T12:00:00Z',
    shippingAddress: '34, Andheri East, Mumbai 400069',
    paymentMethod: 'UPI',
  },
  {
    id: 'ORD-008',
    customerName: 'Meera Nair',
    customerEmail: 'meera.nair@email.com',
    customerPhone: '+91 98765 22222',
    items: [
      { productId: 'extra-virgin-olive', name: 'Extra Virgin Olive Oil', quantity: 1, price: 650, image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=100&h=100&fit=crop' },
      { productId: 'turmeric-powder', name: 'Organic Turmeric Powder', quantity: 3, price: 189, image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=100&h=100&fit=crop' },
    ],
    total: 1217,
    status: 'shipped',
    createdAt: '2024-01-13T18:30:00Z',
    shippingAddress: '12, Powai, Mumbai 400076',
    paymentMethod: 'Card',
    trackingNumber: 'AIR456789123',
  },
];

// Mock Customers Data
export const mockCustomers: Customer[] = [
  {
    id: 'CUS-001',
    name: 'Rahul Sharma',
    email: 'rahul.sharma@email.com',
    phone: '+91 98765 43210',
    totalOrders: 12,
    totalSpent: 15680,
    joinDate: '2023-06-15',
    lastOrder: '2024-01-15',
    address: '42, MG Road, Mumbai 400001',
  },
  {
    id: 'CUS-002',
    name: 'Priya Patel',
    email: 'priya.patel@email.com',
    phone: '+91 98765 12345',
    totalOrders: 8,
    totalSpent: 24500,
    joinDate: '2023-08-20',
    lastOrder: '2024-01-14',
    address: '15, Linking Road, Bandra, Mumbai 400050',
  },
  {
    id: 'CUS-003',
    name: 'Amit Kumar',
    email: 'amit.kumar@email.com',
    phone: '+91 99887 76655',
    totalOrders: 5,
    totalSpent: 8920,
    joinDate: '2023-10-05',
    lastOrder: '2024-01-13',
    address: '78, Marine Drive, Mumbai 400020',
  },
  {
    id: 'CUS-004',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@email.com',
    phone: '+91 91234 56789',
    totalOrders: 15,
    totalSpent: 42000,
    joinDate: '2023-04-10',
    lastOrder: '2024-01-10',
    address: '203, Banjara Hills, Hyderabad 500034',
  },
  {
    id: 'CUS-005',
    name: 'Vikram Singh',
    email: 'vikram.singh@email.com',
    phone: '+91 98765 11111',
    totalOrders: 3,
    totalSpent: 4500,
    joinDate: '2023-12-01',
    lastOrder: '2024-01-12',
    address: '56, JP Nagar, Bangalore 560078',
  },
  {
    id: 'CUS-006',
    name: 'Anjali Gupta',
    email: 'anjali.gupta@email.com',
    phone: '+91 99887 65432',
    totalOrders: 7,
    totalSpent: 12300,
    joinDate: '2023-07-22',
    lastOrder: '2024-01-15',
    address: '89, Koramangala, Bangalore 560034',
  },
  {
    id: 'CUS-007',
    name: 'Rohit Mehta',
    email: 'rohit.mehta@email.com',
    phone: '+91 91234 99999',
    totalOrders: 9,
    totalSpent: 18750,
    joinDate: '2023-05-18',
    lastOrder: '2024-01-14',
    address: '34, Andheri East, Mumbai 400069',
  },
  {
    id: 'CUS-008',
    name: 'Meera Nair',
    email: 'meera.nair@email.com',
    phone: '+91 98765 22222',
    totalOrders: 11,
    totalSpent: 28900,
    joinDate: '2023-06-30',
    lastOrder: '2024-01-13',
    address: '12, Powai, Mumbai 400076',
  },
];

// Mock Products with Stock
export const mockProducts: Product[] = [
  { id: 'organic-banana', name: 'Organic Banana', description: 'Farm-fresh organic bananas', price: 45, originalPrice: 55, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&h=600&fit=crop', category: 'Fresh Produce', categorySlug: 'fresh-produce', inStock: true, stock: 150, unit: 'dozen', badges: ['Organic', 'Farm Fresh'], origin: 'Madhya Pradesh', sales: 234 },
  { id: 'organic-spinach', name: 'Organic Spinach', description: 'Fresh organic spinach leaves', price: 35, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&h=600&fit=crop', category: 'Fresh Produce', categorySlug: 'fresh-produce', inStock: true, stock: 80, unit: 'bunch', badges: ['Organic', 'Local'], origin: 'Punjab', sales: 156 },
  { id: 'avocado', name: 'Ripe Avocado', description: 'Perfectly ripened Hass avocados', price: 89, originalPrice: 120, image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=600&h=600&fit=crop', category: 'Fresh Produce', categorySlug: 'fresh-produce', inStock: true, stock: 45, unit: 'piece', badges: ['Premium', 'Ripe'], origin: 'Kerala', sales: 89 },
  { id: 'mixed-berries', name: 'Mixed Berries Pack', description: 'A curated mix of fresh berries', price: 249, image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=600&h=600&fit=crop', category: 'Fresh Produce', categorySlug: 'fresh-produce', inStock: true, stock: 25, unit: '250g', badges: ['Fresh', 'Seasonal'], origin: 'Himachal Pradesh', sales: 67 },
  { id: 'farm-fresh-milk', name: 'Farm Fresh Milk', description: 'Pure, unhomogenized milk', price: 75, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&h=600&fit=crop', category: 'Dairy & Eggs', categorySlug: 'dairy-eggs', inStock: true, stock: 200, unit: '1 liter', badges: ['Farm Fresh', 'No Preservatives'], origin: 'Maharashtra', sales: 456 },
  { id: 'organic-eggs', name: 'Organic Farm Eggs', description: 'Free-range organic eggs', price: 180, image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=600&h=600&fit=crop', category: 'Dairy & Eggs', categorySlug: 'dairy-eggs', inStock: true, stock: 120, unit: '12 pieces', badges: ['Free Range', 'Organic'], origin: 'Punjab', sales: 312 },
  { id: 'greek-yogurt', name: 'Greek Yogurt', description: 'Creamy, high-protein Greek yogurt', price: 120, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=600&fit=crop', category: 'Dairy & Eggs', categorySlug: 'dairy-eggs', inStock: true, stock: 65, unit: '500g', badges: ['High Protein', 'Probiotic'], origin: 'Maharashtra', sales: 189 },
  { id: 'paneer-fresh', name: 'Fresh Paneer', description: 'Soft, fresh cottage cheese', price: 165, image: 'https://images.unsplash.com/photo-1559561853-08451507cbe7?w=600&h=600&fit=crop', category: 'Dairy & Eggs', categorySlug: 'dairy-eggs', inStock: true, stock: 40, unit: '500g', badges: ['Fresh', 'Pure'], origin: 'Delhi NCR', sales: 145 },
  { id: 'chicken-breast', name: 'Chicken Breast', description: 'Boneless, skinless chicken breast', price: 299, originalPrice: 350, image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&h=600&fit=crop', category: 'Meat & Seafood', categorySlug: 'meat-seafood', inStock: true, stock: 85, unit: '1 kg', badges: ['Antibiotic Free', 'Lean Protein'], origin: 'Haryana', sales: 278 },
  { id: 'salmon-fillet', name: 'Atlantic Salmon Fillet', description: 'Premium quality salmon fillet', price: 899, image: 'https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=600&h=600&fit=crop', category: 'Meat & Seafood', categorySlug: 'meat-seafood', inStock: true, stock: 15, unit: '500g', badges: ['Premium', 'Rich in Omega-3'], origin: 'Kerala', sales: 56 },
  { id: 'mutton-curry-cut', name: 'Mutton Curry Cut', description: 'Premium mutton pieces', price: 549, image: 'https://images.unsplash.com/photo-1511690656952-34342d5c2895?w=600&h=600&fit=crop', category: 'Meat & Seafood', categorySlug: 'meat-seafood', inStock: true, stock: 30, unit: '1 kg', badges: ['Premium', 'Grass Fed'], origin: 'Rajasthan', sales: 123 },
  { id: 'sourdough-bread', name: 'Artisan Sourdough', description: 'Hand-crafted sourdough bread', price: 120, image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=600&h=600&fit=crop', category: 'Bakery', categorySlug: 'bakery', inStock: true, stock: 25, unit: '400g', badges: ['Artisan', 'Fermented'], origin: 'Mumbai', sales: 89 },
  { id: 'multigrain-bread', name: 'Multigrain Bread', description: 'Hearty multigrain bread', price: 85, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=600&fit=crop', category: 'Bakery', categorySlug: 'bakery', inStock: true, stock: 35, unit: '400g', badges: ['High Fiber', 'Whole Grain'], origin: 'Mumbai', sales: 112 },
  { id: 'croissants', name: 'Butter Croissants', description: 'Flaky, buttery croissants', price: 60, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=600&fit=crop', category: 'Bakery', categorySlug: 'bakery', inStock: true, stock: 50, unit: 'piece', badges: ['Fresh Baked', 'Butter'], origin: 'Mumbai', sales: 234 },
  { id: 'basmati-rice', name: 'Premium Basmati Rice', description: 'Aged basmati rice', price: 399, originalPrice: 450, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=600&fit=crop', category: 'Pantry Staples', categorySlug: 'pantry-staples', inStock: true, stock: 100, unit: '5 kg', badges: ['Aged', 'Premium'], origin: 'Punjab', sales: 345 },
  { id: 'extra-virgin-olive', name: 'Extra Virgin Olive Oil', description: 'Cold-pressed olive oil', price: 650, image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&h=600&fit=crop', category: 'Pantry Staples', categorySlug: 'pantry-staples', inStock: true, stock: 20, unit: '500ml', badges: ['Cold Pressed', 'Imported'], origin: 'Italy', sales: 78 },
  { id: 'turmeric-powder', name: 'Organic Turmeric Powder', description: 'Pure organic turmeric', price: 189, image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&h=600&fit=crop', category: 'Pantry Staples', categorySlug: 'pantry-staples', inStock: true, stock: 75, unit: '200g', badges: ['Organic', 'High Curcumin'], origin: 'Kerala', sales: 156 },
  { id: 'ghee', name: 'Desi Cow Ghee', description: 'Pure ghee from grass-fed cow milk', price: 850, image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?w=600&h=600&fit=crop', category: 'Pantry Staples', categorySlug: 'pantry-staples', inStock: true, stock: 12, unit: '500ml', badges: ['Traditional', 'Cow Ghee'], origin: 'Rajasthan', sales: 89 },
  { id: 'cold-pressed-juice', name: 'Cold Pressed Orange Juice', description: '100% pure cold-pressed juice', price: 149, image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&h=600&fit=crop', category: 'Beverages', categorySlug: 'beverages', inStock: true, stock: 45, unit: '1 liter', badges: ['No Sugar', 'Cold Pressed'], origin: 'Maharashtra', sales: 167 },
  { id: 'green-tea', name: 'Organic Green Tea', description: 'Premium organic green tea', price: 220, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=600&fit=crop', category: 'Beverages', categorySlug: 'beverages', inStock: true, stock: 90, unit: '100 bags', badges: ['Organic', 'Antioxidant'], origin: 'Assam', sales: 234 },
  { id: 'almond-milk', name: 'Unsweetened Almond Milk', description: 'Creamy, plant-based almond milk', price: 199, image: 'https://images.unsplash.com/photo-1600788907416-456578634209?w=600&h=600&fit=crop', category: 'Beverages', categorySlug: 'beverages', inStock: true, stock: 55, unit: '1 liter', badges: ['Plant Based', 'No Sugar'], origin: 'Delhi NCR', sales: 145 },
  { id: 'mixed-nuts', name: 'Premium Mixed Nuts', description: 'A healthy mix of nuts', price: 399, originalPrice: 450, image: 'https://images.unsplash.com/photo-1599599810769-bcde5a45dd03?w=600&h=600&fit=crop', category: 'Snacks & Healthy', categorySlug: 'snacks-healthy', inStock: true, stock: 30, unit: '250g', badges: ['Premium', 'High Protein'], origin: 'California', sales: 112 },
  { id: 'protein-bars', name: 'Chocolate Protein Bars', description: 'High-protein energy bars', price: 120, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop', category: 'Snacks & Healthy', categorySlug: 'snacks-healthy', inStock: true, stock: 100, unit: '6 bars', badges: ['High Protein', 'Natural'], origin: 'India', sales: 289 },
  { id: 'granola', name: 'Honey Granola', description: 'Crunchy granola with honey', price: 249, image: 'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?w=600&h=600&fit=crop', category: 'Snacks & Healthy', categorySlug: 'snacks-healthy', inStock: true, stock: 40, unit: '400g', badges: ['Crunchy', 'Natural Honey'], origin: 'Himachal Pradesh', sales: 98 },
  { id: 'multivitamin', name: 'Daily Multivitamin', description: 'Complete daily multivitamin', price: 599, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&fit=crop', category: 'Supplements', categorySlug: 'supplements', inStock: true, stock: 8, unit: '60 tablets', badges: ['Immunity', 'Complete'], origin: 'USA', sales: 145 },
  { id: 'omega3', name: 'Omega-3 Fish Oil', description: 'Pure fish oil capsules', price: 449, image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=600&h=600&fit=crop', category: 'Supplements', categorySlug: 'supplements', inStock: true, stock: 18, unit: '90 softgels', badges: ['Heart Health', 'Pure'], origin: 'Norway', sales: 178 },
  { id: 'vitamin-d3', name: 'Vitamin D3 Supplements', description: 'High-potency vitamin D3', price: 349, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&fit=crop', category: 'Supplements', categorySlug: 'supplements', inStock: true, stock: 25, unit: '60 tablets', badges: ['Bone Health', 'High Potency'], origin: 'USA', sales: 156 },
];

// Mock Shipping Data
export const mockShippings: Shipping[] = [
  {
    id: 'SHIP-001',
    orderId: 'ORD-003',
    carrier: 'FedEx',
    trackingNumber: 'AIR123456789',
    status: 'in_transit',
    estimatedDelivery: '2024-01-16',
    currentLocation: 'Mumbai Distribution Center',
    events: [
      { status: 'Shipped', location: 'Mumbai', timestamp: '2024-01-13T14:00:00Z' },
      { status: 'In Transit', location: 'Mumbai Distribution Center', timestamp: '2024-01-14T09:30:00Z' },
      { status: 'Out for Delivery', location: 'South Mumbai', timestamp: '2024-01-15T08:00:00Z' },
    ],
  },
  {
    id: 'SHIP-002',
    orderId: 'ORD-004',
    carrier: 'DTDC',
    trackingNumber: 'AIR987654321',
    status: 'delivered',
    estimatedDelivery: '2024-01-12',
    currentLocation: 'Delivered',
    events: [
      { status: 'Shipped', location: 'Hyderabad', timestamp: '2024-01-10T16:00:00Z' },
      { status: 'In Transit', location: 'Secunderabad', timestamp: '2024-01-11T10:00:00Z' },
      { status: 'Out for Delivery', location: 'Banjara Hills', timestamp: '2024-01-12T07:00:00Z' },
      { status: 'Delivered', location: 'Banjara Hills', timestamp: '2024-01-12T14:30:00Z' },
    ],
  },
  {
    id: 'SHIP-003',
    orderId: 'ORD-008',
    carrier: 'Bluedart',
    trackingNumber: 'AIR456789123',
    status: 'out_for_delivery',
    estimatedDelivery: '2024-01-15',
    currentLocation: 'Powai Area',
    events: [
      { status: 'Shipped', location: 'Mumbai', timestamp: '2024-01-13T18:00:00Z' },
      { status: 'In Transit', location: 'Andheri', timestamp: '2024-01-14T12:00:00Z' },
      { status: 'Out for Delivery', location: 'Powai', timestamp: '2024-01-15T07:30:00Z' },
    ],
  },
];

// Analytics Data
export const analyticsData = {
  revenue: [
    { month: 'Aug', value: 45000 },
    { month: 'Sep', value: 52000 },
    { month: 'Oct', value: 48000 },
    { month: 'Nov', value: 61000 },
    { month: 'Dec', value: 75000 },
    { month: 'Jan', value: 89000 },
  ],
  orders: [
    { month: 'Aug', value: 120 },
    { month: 'Sep', value: 145 },
    { month: 'Oct', value: 138 },
    { month: 'Nov', value: 175 },
    { month: 'Dec', value: 210 },
    { month: 'Jan', value: 256 },
  ],
  topProducts: [
    { name: 'Farm Fresh Milk', sales: 456, revenue: 34200 },
    { name: 'Croissants', sales: 234, revenue: 14040 },
    { name: 'Organic Green Tea', sales: 234, revenue: 51480 },
    { name: 'Greek Yogurt', sales: 189, revenue: 22680 },
    { name: 'Protein Bars', sales: 289, revenue: 34680 },
  ],
  categoryBreakdown: [
    { name: 'Fresh Produce', percentage: 28 },
    { name: 'Dairy & Eggs', percentage: 22 },
    { name: 'Pantry Staples', percentage: 18 },
    { name: 'Beverages', percentage: 12 },
    { name: 'Meat & Seafood', percentage: 10 },
    { name: 'Bakery', percentage: 6 },
    { name: 'Snacks & Healthy', percentage: 3 },
    { name: 'Supplements', percentage: 1 },
  ],
};

// Dashboard Stats
export const dashboardStats = {
  totalOrders: 1247,
  totalRevenue: 458920,
  pendingOrders: 23,
  pendingShipments: 15,
  lowStockProducts: 5,
  totalCustomers: 892,
  growth: 12.5,
};