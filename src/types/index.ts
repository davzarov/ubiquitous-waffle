export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description?: string;
  image?: string;
  inStock: boolean;
}

export interface Customer {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  notes?: string;
}

export interface OrderItem {
  product: Product;
  quantity: number;
  notes?: string;
}

export interface Order {
  id: string;
  items: OrderItem[];
  customer?: Customer;
  discount?: Discount;
  orderType: "takeout" | "delivery" | "dine-in";
  orderDetails: {
    tableNumber?: string;
    deliveryAddress?: string;
    mapLink?: string;
    specialInstructions?: string;
  };
  subtotal: number;
  tax: number;
  total: number;
  status: "pending" | "preparing" | "ready" | "completed";
  createdAt: Date;
}

export interface Discount {
  id: string;
  name: string;
  type: "percentage" | "fixed";
  value: number;
  description?: string;
  isActive: boolean;
  minOrderAmount?: number;
  maxDiscountAmount?: number;
  validFrom?: Date;
  validTo?: Date;
}
