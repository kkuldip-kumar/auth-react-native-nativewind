export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  category: string;
  stock: number;
  badge?: 'new' | 'sale' | 'trending';
};

export type CartItem = {
  productId: string;
  quantity: number;
  product: Product;
};

export type Address = {
  id: string;
  name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  isDefault: boolean;
};

export type OrderItem = {
  productId: string;
  quantity: number;
  price: number;
  product: Product;
};

export type Order = {
  id: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: Address;
  paymentMethod: 'card' | 'upi' | 'netbanking';
  createdAt: Date;
  updatedAt: Date;
  estimatedDelivery?: Date;
  trackingNumber?: string;
};

export type User = {
  id: string;
  email: string;
  name: string;
  phone: string;
  avatar?: string;
  addresses: Address[];
  defaultAddressId?: string;
  createdAt: Date;
};
