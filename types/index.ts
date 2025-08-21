export interface GoldProduct {
  id: string;
  name: string;
  weight: number; // in grams
  purity: number; // 999, 916, etc.
  price: number;
  premium: number; // percentage
  image: string;
  description: string;
  inStock: boolean;
  category: 'coins' | 'bars' | 'jewelry';
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: Address;
  kycStatus: 'pending' | 'verified' | 'rejected';
  kycDocuments: KYCDocument[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface KYCDocument {
  id: string;
  type: 'passport' | 'drivers_license' | 'national_id' | 'utility_bill';
  url: string;
  status: 'pending' | 'approved' | 'rejected';
  uploadedAt: Date;
}

export interface Order {
  id: string;
  userId: string;
  products: OrderProduct[];
  subtotal: number;
  premium: number;
  tax: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  shippingAddress: Address;
  trackingNumber?: string;
  estimatedDelivery?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderProduct {
  productId: string;
  quantity: number;
  price: number;
  total: number;
}

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export type PaymentStatus = 
  | 'pending'
  | 'processing'
  | 'completed'
  | 'failed'
  | 'refunded';

export interface TrackingInfo {
  trackingNumber: string;
  carrier: string;
  status: string;
  estimatedDelivery: Date;
  currentLocation: string;
  events: TrackingEvent[];
  lastUpdated: Date;
}

export interface TrackingEvent {
  timestamp: Date;
  location: string;
  status: string;
  description: string;
}

export interface GoldPrice {
  price: number;
  currency: string;
  timestamp: Date;
  change24h: number;
  changePercent24h: number;
}

export interface AdminStats {
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  lowInventoryProducts: GoldProduct[];
  recentOrders: Order[];
}

export interface StripePaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: string;
  client_secret: string;
} 