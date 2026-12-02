import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AlertController, LoadingController, IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
  IonBackButton, IonList, IonItem, IonLabel, IonButton, IonIcon, IonFooter, IonNote,
  IonItemSliding, IonItemOptions, IonItemOption } from '@ionic/angular/standalone';
import { CartService } from '../services/cart.service';
import { OrderService } from '../services/order.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CurrencyPipe, RouterLink, IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
    IonList, IonItem, IonLabel, IonButton, IonIcon, IonFooter, IonNote, IonItemSliding, IonItemOptions, IonItemOption],
  template: `
  <ion-header>
    <ion-toolbar color="primary">
      <ion-buttons slot="start"><ion-back-button defaultHref="/catalog"></ion-back-button></ion-buttons>
      <ion-title>Mi carrito ({{ cart.count() }})</ion-title>
    </ion-toolbar>
  </ion-header>
  <ion-content>
    @if (cart.cartItems().length === 0) {
      <div class="empty fade-in">
        <div style="font-size:5rem">🛒</div>
        <p>El carrito está vacío.</p>
        <ion-button routerLink="/catalog">Ver catálogo</ion-button>
      </div>
    } @else {
      <ion-list>
        @for (i of cart.cartItems(); track i.product.id) {
          <ion-item-sliding>
            <ion-item>
              <span slot="start" style="font-size:2rem">{{ i.product.emoji }}</span>
              <ion-label>
                <h2>{{ i.product.name }}</h2>
                <p>{{ i.product.price | currency:'MXN':'symbol-narrow' }} c/u</p>
              </ion-label>
              <ion-button fill="clear" (click)="cart.setQuantity(i.product.id, i.quantity - 1)"><ion-icon slot="icon-only" name="remove-outline"></ion-icon></ion-button>
              <strong>{{ i.quantity }}</strong>
              <ion-button fill="clear" (click)="cart.setQuantity(i.product.id, i.quantity + 1)"><ion-icon slot="icon-only" name="add-outline"></ion-icon></ion-button>
            </ion-item>
            <ion-item-options side="end">
              <ion-item-option color="danger" (click)="cart.remove(i.product.id)"><ion-icon slot="icon-only" name="trash-outline"></ion-icon></ion-item-option>
            </ion-item-options>
          </ion-item-sliding>
        }
      </ion-list>
      <ion-note class="ion-padding">Deslice un producto a la izquierda para eliminarlo.</ion-note>
    }
  </ion-content>
  @if (cart.cartItems().length > 0) {
    <ion-footer class="ion-padding">
      <div class="total"><span>Total</span><span>{{ cart.total() | currency:'MXN':'symbol-narrow' }}</span></div>
      <ion-button expand="block" color="tertiary" [disabled]="sending()" (click)="confirm()">Enviar pedido</ion-button>
    </ion-footer>
  }`,
  styles: [`
    .empty { text-align: center; margin-top: 30%; color: #666; }
    .total { display: flex; justify-content: space-between; font-size: 1.3rem; font-weight: 800; color: var(--ion-color-primary); margin-bottom: .5rem; }
  `]
})
export class CartPage {
  cart = inject(CartService);
  private orders = inject(OrderService);
  private alert = inject(AlertController);
  private loading = inject(LoadingController);
  private router = inject(Router);
  sending = signal(false);

  async confirm() {
    const a = await this.alert.create({
      header: 'Confirmar pedido',
      message: `Se enviará un pedido de ${this.cart.count()} productos.`,
      buttons: [{ text: 'Cancelar', role: 'cancel' }, { text: 'Confirmar', handler: () => this.send() }]
    });
    a.present();
  }

  private async send() {
    this.sending.set(true);
    const l = await this.loading.create({ message: 'Enviando pedido...', spinner: 'crescent' });
    await l.present();
    this.orders.submit().subscribe(() => {
      l.dismiss();
      this.sending.set(false);
      this.cart.clear();
      this.router.navigateByUrl('/confirmation', { replaceUrl: true });
    });
  }
}
