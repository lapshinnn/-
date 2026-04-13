export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  products: Array<{ product: Product; quantity: number }>;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: Date;
}

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Кирпич керамический М-150',
    description: 'Кирпич полнотелый, размер 250x120x65 мм',
    price: 7.5,
    category: 'Кирпич и блоки',
    image: 'https://example.com/brick.jpg',
    stock: 5000
  },
  {
    id: '2',
    name: 'Цемент ПЦ-400 Д20',
    description: 'Цемент портландцементный 50 кг',
    price: 250,
    category: 'Цемент и сухие смеси',
    image: 'https://example.com/cement.jpg',
    stock: 200
  },
  {
    id: '3',
    name: 'Арматура А3 Д10',
    description: 'Стальная арматура диаметром 10 мм',
    price: 35,
    category: 'Металлопрокат',
    image: 'https://example.com/rebar.jpg',
    stock: 1000
  },
  {
    id: '4',
    name: 'Фанера ФК 1525x1525х4 мм',
    description: 'Фанера влагостойкая',
    price: 280,
    category: 'Древесные материалы',
    image: 'https://example.com/plywood.jpg',
    stock: 150
  }
];

const mockOrders: Order[] = [
  {
    id: 'ORD001',
    customerName: 'Иванов Иван Иванович',
    customerEmail: 'ivanov@example.com',
    products: [
      { product: mockProducts[0], quantity: 100 },
      { product: mockProducts[1], quantity: 2 }
    ],
    total: 1000,
    status: 'processing',
    createdAt: new Date('2024-01-15')
  },
  {
    id: 'ORD002',
    customerName: 'Петров Петр Петрович',
    customerEmail: 'petrov@example.com',
    products: [
      { product: mockProducts[2], quantity: 50 }
    ],
    total: 1750,
    status: 'shipped',
    createdAt: new Date('2024-01-20')
  }
];

export class MockAPI {
  async getProducts(): Promise<Product[]> {
    return new Promise(resolve => setTimeout(() => resolve(mockProducts), 500));
  }

  async getProduct(id: string): Promise<Product | null> {
    return new Promise(resolve => setTimeout(() => {
      const product = mockProducts.find(p => p.id === id);
      resolve(product || null);
    }, 300));
  }

  async getOrders(): Promise<Order[]> {
    return new Promise(resolve => setTimeout(() => resolve(mockOrders), 800));
  }

  async createOrder(orderData: {
    customerName: string;
    customerEmail: string;
    products: Array<{ productId: string; quantity: number }>;
  }): Promise<Order> {
    return new Promise(resolve => setTimeout(() => {
      const products = orderData.products.map(item => ({
        product: mockProducts.find(p => p.id === item.productId)!,
        quantity: item.quantity
      }));

      const total = products.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

      const newOrder: Order = {
        id: `ORD${Date.now()}`,
        customerName: orderData.customerName,
        customerEmail: orderData.customerEmail,
        products,
        total,
        status: 'pending',
        createdAt: new Date()
      };

      mockOrders.unshift(newOrder);
      resolve(newOrder);
    }, 1000));
  }

  async getRecentActivity(): Promise<Array<{
    type: 'order' | 'message' | 'product';
    title: string;
    description: string;
    time: Date;
  }>> {
    return new Promise(resolve => setTimeout(() => {
      resolve([
        {
          type: 'order',
          title: 'Новый заказ',
          description: 'Заказ №12345 на сумму 15 000 ₽',
          time: new Date(Date.now() - 3600000)
        },
        {
          type: 'message',
          title: 'Новое сообщение',
          description: 'От Ивана Иванова',
          time: new Date(Date.now() - 300000)
        },
        {
          type: 'product',
          title: 'Новый товар',
          description: 'Добавлен товар "Кирпич керамический"',
          time: new Date(Date.now() - 10800000)
        }
      ]);
    }, 200));
  }
}

export const mockAPI = new MockAPI();