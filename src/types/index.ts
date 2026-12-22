export type MetalType = "Gold" | "Rose Gold" | "White Gold" | "Platinum";
export type GoldPurity = "18K" | "22K" | "950 Platinum";
export type DiamondType = "Natural" | "Lab-Grown" | "None";
export type DiamondShape =
  | "Round"
  | "Emerald"
  | "Oval"
  | "Pear"
  | "Radiant"
  | "Princess"
  | "Marquise";
export type DiamondCut = "Ideal" | "Excellent" | "Very Good";
export type DiamondColor = "D" | "E" | "F" | "G" | "H";
export type DiamondClarity = "IF" | "VVS1" | "VVS2" | "VS1" | "VS2";

export interface ProductDiamondSpec {
  diamondType: DiamondType;
  totalCarat: number;
  shape: DiamondShape;
  cut: DiamondCut;
  color: DiamondColor;
  clarity: DiamondClarity;
  stoneCount: number;
  certificationNote: string; // Transparent note — never fabricated cert numbers
}

export interface ProductMetalSpec {
  metalType: MetalType;
  purity: GoldPurity;
  color: string;
  weightGrams: number;
  availableColors: string[];
  availablePurities: GoldPurity[];
  makingChargesInr: number;
  taxRatePercent: number;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  category: string;
  categorySlug: string;
  collection: string;
  collectionSlug: string;
  priceInr: number;
  compareAtPriceInr?: number;
  images: string[];
  imagePosition?: string;
  isNew?: boolean;
  isBestseller?: boolean;
  isFeatured?: boolean;
  inStock: boolean;
  stockQty: number;
  rating: number;
  reviewCount: number;
  occasions: string[];
  ringSizes?: string[];
  metal: ProductMetalSpec;
  diamond?: ProductDiamondSpec;
  isDemo: true;
  createdAt: string;
}

export interface CategoryTile {
  slug: string;
  name: string;
  subtitle: string;
  image: string;
  count: number;
}

export interface CollectionItem {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedColor: string;
  selectedPurity: GoldPurity;
  selectedSize?: string;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  isDefault?: boolean;
}

export interface OrderItem {
  productId: string;
  name: string;
  sku: string;
  image: string;
  priceInr: number;
  quantity: number;
  selectedColor: string;
  selectedPurity: GoldPurity;
  selectedSize?: string;
}

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Crafting"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: Omit<Address, "id" | "label" | "isDefault">;
  items: OrderItem[];
  subtotalInr: number;
  discountInr: number;
  taxInr: number;
  shippingInr: number;
  totalInr: number;
  couponCode?: string;
  paymentMethod: "Razorpay (Pending Integration)" | "UPI" | "Card" | "Net Banking" | "Cash on Delivery";
  paymentStatus: "Awaiting Gateway Verification" | "COD Scheduled" | "Demo Draft";
  status: OrderStatus;
  trackingNumber?: string;
  createdAt: string;
}

export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "customer" | "admin";
  addresses: Address[];
  createdAt: string;
}

export interface Coupon {
  code: string;
  discountType: "percent" | "fixed";
  value: number;
  minOrderInr: number;
  description: string;
  isActive: boolean;
}

export interface DemoReview {
  id: string;
  productId?: string;
  author: string;
  city: string;
  productName: string;
  rating: number;
  comment: string;
  date: string;
  isDemo: true;
  approved: boolean;
}
