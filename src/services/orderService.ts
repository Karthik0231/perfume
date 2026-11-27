export interface OrderRecord {
  orderId: string;
  status: 'Placed' | 'Packed in Udupi' | 'In Transit' | 'Delivered';
  estimatedDelivery: string;
  paymentMethod: 'Razorpay UPI' | 'Razorpay Card' | 'Razorpay Net Banking';
  total: number;
  items: { name: string; quantity: number; price: number }[];
}

const STORAGE_KEY = 'kundaroma-orders';

const DEFAULT_ORDERS: Record<string, OrderRecord> = {
  'KND-2026-1042': {
    orderId: 'KND-2026-1042',
    status: 'In Transit',
    estimatedDelivery: '3–5 business days',
    paymentMethod: 'Razorpay UPI',
    total: 999,
    items: [{ name: 'Kadal Eau De Perfum 50ml', quantity: 1, price: 999 }],
  },
};

export const orderService = {
  async createRazorpayOrder(
    items: { name: string; quantity: number; price: number }[],
    paymentMethod: OrderRecord['paymentMethod']
  ): Promise<OrderRecord> {
    await new Promise((r) => setTimeout(r, 650));
    const orderId = `KND-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const record: OrderRecord = {
      orderId,
      status: 'Placed',
      estimatedDelivery: '4–6 business days',
      paymentMethod,
      total,
      items,
    };
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') as Record<
      string,
      OrderRecord
    >;
    existing[orderId] = record;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    return record;
  },

  async trackOrder(orderId: string): Promise<OrderRecord | null> {
    await new Promise((r) => setTimeout(r, 350));
    const cleaned = orderId.trim().toUpperCase();
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') as Record<
      string,
      OrderRecord
    >;
    return stored[cleaned] || DEFAULT_ORDERS[cleaned] || null;
  },

  async subscribeNewsletter(email: string): Promise<boolean> {
    await new Promise((r) => setTimeout(r, 400));
    if (!email.includes('@')) {
      throw new Error('Please enter a valid email address.');
    }
    return true;
  },

  async submitContact(payload: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): Promise<boolean> {
    await new Promise((r) => setTimeout(r, 450));
    if (!payload.name.trim() || !payload.email.includes('@') || !payload.message.trim()) {
      throw new Error('Please fill in your name, email, and message.');
    }
    return true;
  },
};
