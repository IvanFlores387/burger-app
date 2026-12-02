import { Injectable, inject } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { Order } from '../models/product';
import { CartService } from './cart.service';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private cart = inject(CartService);
  private auth = inject(AuthService);
  lastOrder: Order | null = null;

  /** Simula el envío de la orden a un servidor con 1.5 s de latencia. */
  submit(): Observable<Order> {
    const order: Order = {
      id: 'ORD-' + Date.now().toString().slice(-6),
      customer: this.auth.user() ?? 'Invitado',
      items: this.cart.cartItems(),
      total: this.cart.total(),
      date: new Date().toISOString()
    };
    this.lastOrder = order;
    return of(order).pipe(delay(1500));
  }
}
