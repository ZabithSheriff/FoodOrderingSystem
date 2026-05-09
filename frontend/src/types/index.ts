export type Role = 'ADMIN' | 'CUSTOMER';

export type FoodStatus = 'AVAILABLE' | 'OUT_OF_STOCK';

export type OrderStatus = 'PLACED' | 'PREPARING' | 'DELIVERED' | 'CANCELLED';

export type PaymentStatus = 'PENDING' | 'COMPLETED' | 'FAILED';

export interface AuthResponse {
  token: string;
  email: string;
  name: string;
  role: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: Role;
}

export interface Category {
  id: number;
  name: string;
  description: string;
}

export interface FoodItem {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  status: FoodStatus;
  category: Category;
}

export interface CartItem {
  id: number;
  foodItem: FoodItem;
  quantity: number;
}

export interface Cart {
  id: number;
  cartItems: CartItem[];
}

export interface OrderItem {
  id: number;
  foodItem: FoodItem;
  quantity: number;
  price: number;
}

export interface Payment {
  id: number;
  amount: number;
  status: PaymentStatus;
  paymentMethod: string;
  paidAt: string;
}

export interface Order {
  id: number;
  user: User;
  orderItems: OrderItem[];
  status: OrderStatus;
  totalAmount: number;
  deliveryAddress: string;
  createdAt: string;
  payment: Payment;
}
