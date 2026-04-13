export interface Order {
  id: string;
  userId: string;
  products: OrderItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: Date;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface OrderCreate {
  userId: string;
  products: OrderItem[];
  total: number;
  status?: 'pending' | 'confirmed' | 'shipped' | 'delivered';
}

export interface OrderUpdate {
  status?: 'pending' | 'confirmed' | 'shipped' | 'delivered';
}