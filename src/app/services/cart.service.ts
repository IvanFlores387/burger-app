import { Injectable, computed, signal } from '@angular/core';
import { CartItem, Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly items = signal<CartItem[]>(this.load());

  readonly cartItems = this.items.asReadonly();
  readonly count = computed(() => this.items().reduce((acc, i) => acc + i.quantity, 0));
  readonly total = computed(() => this.items().reduce((acc, i) => acc + i.quantity * i.product.price, 0));

  add(product: Product, quantity = 1): void {
    const list = [...this.items()];
    const found = list.find(i => i.product.id === product.id);
    if (found) {
      found.quantity += quantity;
    } else {
      list.push({ product, quantity });
    }
    this.save(list);
  }

  setQuantity(productId: number, quantity: number): void {
    const list = this.items()
      .map(i => (i.product.id === productId ? { ...i, quantity } : i))
      .filter(i => i.quantity > 0);
    this.save(list);
  }

  remove(productId: number): void {
    this.save(this.items().filter(i => i.product.id !== productId));
  }

  clear(): void {
    this.save([]);
  }

  private save(list: CartItem[]): void {
    this.items.set(list);
    try { localStorage.setItem('cart', JSON.stringify(list)); } catch { /* almacenamiento no disponible */ }
  }

  private load(): CartItem[] {
    try { return JSON.parse(localStorage.getItem('cart') ?? '[]'); } catch { return []; }
  }
}
