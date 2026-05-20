/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'tacos' | 'quesadillas' | 'bebidas' | 'extras';
  imageUrl: string;
  isAvailable: boolean;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  shift: 'Matutino' | 'Vespertino' | 'Nocturno';
}

export type OrderStatus = 'pendiente' | 'preparando' | 'listo' | 'entregado' | 'cancelado';

export interface CartCustomization {
  noOnion?: boolean;
  noCilantro?: boolean;
  withPineapple?: boolean;
  extraCheese?: boolean;
  notes?: string;
}

export interface CartItem {
  id: string; // unique cart item instance ID (product.id + combinations)
  product: Product;
  quantity: number;
  customization: CartCustomization;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
  customizationSummary: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  serviceType: 'local' | 'llevar'; // Comer aquí o Para llevar
  tableNumber?: string; // Optativo si come aquí
  notes?: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export interface UserSession {
  email: string;
  name: string;
  role: 'cliente' | 'empleado' | 'administrador';
  pictureUrl?: string;
}

