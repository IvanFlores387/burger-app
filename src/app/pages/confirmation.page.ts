import { Component, OnInit, inject } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { IonContent, IonButton, IonIcon, IonList, IonItem, IonLabel, IonNote } from '@ionic/angular/standalone';
import { OrderService } from '../services/order.service';

@Component({
  selector: 'app-confirmation',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, IonContent, IonButton, IonIcon, IonList, IonItem, IonLabel, IonNote],
  template: `
  <ion-content class="ion-padding">
    @if (orders.lastOrder; as o) {
      <div class="ok fade-in">
        <ion-icon name="checkmark-circle" color="success"></ion-icon>
        <h1>¡Pedido recibido!</h1>
        <p>Folio <strong>{{ o.id }}</strong> · {{ o.date | date:'short' }}</p>
        <p>Gracias, {{ o.customer }}. Su orden estará lista en 15 a 20 minutos.</p>
      </div>
      <ion-list inset>
        @for (i of o.items; track i.product.id) {
          <ion-item>
            <ion-label>{{ i.quantity }} x {{ i.product.name }}</ion-label>
            <ion-note slot="end">{{ i.quantity * i.product.price | currency:'MXN':'symbol-narrow' }}</ion-note>
          </ion-item>
        }
        <ion-item><ion-label><strong>Total</strong></ion-label><ion-note slot="end"><strong>{{ o.total | currency:'MXN':'symbol-narrow' }}</strong></ion-note></ion-item>
      </ion-list>
    }
    <ion-button expand="block" (click)="back()">Hacer otro pedido</ion-button>
  </ion-content>`,
  styles: [`
    .ok { text-align: center; margin: 2rem 0 1rem; }
    .ok ion-icon { font-size: 6rem; animation: bump .6s ease-out; }
    h1 { font-weight: 800; color: var(--ion-color-primary); }
  `]
})
export class ConfirmationPage implements OnInit {
  orders = inject(OrderService);
  private router = inject(Router);

  ngOnInit() {
    if (!this.orders.lastOrder) this.router.navigateByUrl('/catalog', { replaceUrl: true });
    else this.notify();
  }

  back() { this.router.navigateByUrl('/catalog', { replaceUrl: true }); }

  /** Notificación del navegador (si el usuario la permite). */
  private async notify() {
    if (!('Notification' in window)) return;
    try {
      const perm = await Notification.requestPermission();
      if (perm === 'granted') new Notification('Burger App', { body: `Pedido ${this.orders.lastOrder?.id} confirmado`, icon: 'assets/icons/icon-192x192.png' });
    } catch { /* notificaciones no soportadas */ }
  }
}
