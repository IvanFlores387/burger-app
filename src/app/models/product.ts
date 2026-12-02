export type Category = 'hamburguesa' | 'bebida' | 'complemento';

export interface Product {
  id: number;
  name: string;
  category: Category;
  price: number;
  emoji: string;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customer: string;
  items: CartItem[];
  total: number;
  date: string;
}
