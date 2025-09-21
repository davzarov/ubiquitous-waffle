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

export type OrderType = "takeout" | "delivery" | "dine-in";
export type OrderStatus = "pending" | "preparing" | "ready" | "completed";

export interface Order {
  id: string;
  items: OrderItem[];
  customer?: Customer;
  discount?: Discount;
  orderType: OrderType;
  orderDetails: {
    tableNumber?: string;
    deliveryAddress?: string;
    mapLink?: string;
    specialInstructions?: string;
  };
  subtotal: number;
  tax: number;
  total: number;
  status: OrderStatus;
  createdAt: Date;
}

export type DiscountType = "percentage" | "fixed";

export interface Discount {
  id: string;
  name: string;
  type: DiscountType;
  value: number;
  description?: string;
  isActive: boolean;
  minOrderAmount?: number;
  maxDiscountAmount?: number;
  validFrom?: Date;
  validTo?: Date;
}

export interface Ingredient {
  id: string;
  name: string;
  category: string;
  unit: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unitCost: number;
  supplier: string;
  lastRestocked?: Date;
}

export type PurchaseStatus =
  | "pending"
  | "confirmed"
  | "delivered"
  | "cancelled";

export interface Purchase {
  id: string;
  orderNumber: string;
  supplier: string;
  orderDate: Date;
  deliveryDate?: Date;
  status: PurchaseStatus;
  items: {
    ingredient: string;
    quantity: number;
    unit: string;
    unitPrice: number;
    total: number;
  }[];
  subtotal: number;
  tax: number;
  total: number;
}

export type SupplierStatus = "active" | "inactive";

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  category: string;
  rating: number;
  totalOrders: number;
  lastOrderDate?: Date;
  status: SupplierStatus;
}

export type UserRole = "administrador" | "gerente" | "cajero" | "mesero";
export type UserStatus = "activo" | "inactivo";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  lastLogin?: Date;
  createdAt: Date;
}
