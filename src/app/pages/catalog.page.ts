import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AlertController, ToastController, IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
  IonButton, IonIcon, IonBadge, IonSearchbar, IonSegment, IonSegmentButton, IonLabel, IonGrid,
  IonRow, IonCol, IonCard, IonCardContent, IonFab, IonFabButton } from '@ionic/angular/standalone';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { AuthService } from '../services/auth.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CurrencyPipe, RouterLink, IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton,
    IonIcon, IonBadge, IonSearchbar, IonSegment, IonSegmentButton, IonLabel, IonGrid, IonRow, IonCol,
    IonCard, IonCardContent, IonFab, IonFabButton],
  template: `
  <ion-header>
    <ion-toolbar color="primary">
      <ion-title>Hola, {{ auth.user() }}</ion-title>
      <ion-buttons slot="end">
        <ion-button (click)="logout()"><ion-icon slot="icon-only" name="log-out-outline"></ion-icon></ion-button>
      </ion-buttons>
    </ion-toolbar>
    <ion-toolbar color="light">
      <ion-searchbar placeholder="Buscar producto" [debounce]="200" (ionInput)="search.set($any($event).detail.value ?? '')"></ion-searchbar>
    </ion-toolbar>
    <ion-toolbar color="light">
      <ion-segment [value]="category()" (ionChange)="category.set($any($event).detail.value)" scrollable>
        <ion-segment-button value="todos"><ion-label>Todos</ion-label></ion-segment-button>
        <ion-segment-button value="hamburguesa"><ion-label>Hamburguesas</ion-label></ion-segment-button>
        <ion-segment-button value="bebida"><ion-label>Bebidas</ion-label></ion-segment-button>
        <ion-segment-button value="complemento"><ion-label>Extras</ion-label></ion-segment-button>
      </ion-segment>
    </ion-toolbar>
  </ion-header>

  <ion-content>
    <ion-grid>
      <ion-row>
        @for (p of filtered(); track p.id) {
          <ion-col size="6" size-md="4" size-lg="3">
            <ion-card class="fade-in">
              <div class="thumb" [routerLink]="['/product', p.id]"><span class="emoji">{{ p.emoji }}</span></div>
              <ion-card-content>
                <h2 [routerLink]="['/product', p.id]">{{ p.name }}</h2>
                <p class="price">{{ p.price | currency:'MXN':'symbol-narrow' }}</p>
                <ion-button size="small" expand="block" color="tertiary" (click)="add(p)">
                  <ion-icon slot="start" name="add-outline"></ion-icon> Agregar
                </ion-button>
              </ion-card-content>
            </ion-card>
          </ion-col>
        } @empty {
          <ion-col><p class="ion-text-center">No se encontraron productos.</p></ion-col>
        }
      </ion-row>
    </ion-grid>

    <ion-fab slot="fixed" vertical="bottom" horizontal="end">
      <ion-fab-button routerLink="/cart" [class.bump]="bump()">
        <ion-icon name="cart-outline"></ion-icon>
      </ion-fab-button>
      @if (cart.count() > 0) { <ion-badge color="danger" class="fab-badge">{{ cart.count() }}</ion-badge> }
    </ion-fab>
    <div class="total-bar">Total: {{ cart.total() | currency:'MXN':'symbol-narrow' }}</div>
  </ion-content>`,
  styles: [`
    .thumb { background: #eaf6fb; height: 110px; display: flex; align-items: center; justify-content: center; cursor: pointer; }
    ion-card { margin: 4px; }
    h2 { font-weight: 700; color: #222; margin: 0; cursor: pointer; }
    .price { color: var(--ion-color-primary); font-weight: 700; margin: 4px 0 8px; }
    .fab-badge { position: absolute; top: -4px; right: -4px; border-radius: 50%; }
    .total-bar { position: fixed; left: 12px; bottom: 22px; background: #fff; padding: 8px 14px; border-radius: 20px;
      box-shadow: 0 2px 8px rgba(0,0,0,.15); font-weight: 700; color: var(--ion-color-primary); }
    ion-grid { padding-bottom: 90px; }
  `]
})
export class CatalogPage implements OnInit {
  private products = inject(ProductService);
  private toast = inject(ToastController);
  private alert = inject(AlertController);
  private router = inject(Router);
  cart = inject(CartService);
  auth = inject(AuthService);

  all = signal<Product[]>([]);
  search = signal('');
  category = signal<string>('todos');
  bump = signal(false);

  filtered = computed(() => {
    const term = this.search().toLowerCase();
    return this.all().filter(p =>
      (this.category() === 'todos' || p.category === this.category()) &&
      p.name.toLowerCase().includes(term));
  });

  ngOnInit() {
    this.products.getAll().subscribe(list => this.all.set(list));
  }

  async add(p: Product) {
    this.cart.add(p);
    this.bump.set(false);
    setTimeout(() => this.bump.set(true));
    const t = await this.toast.create({ message: `${p.name} agregado al carrito`, duration: 1200, color: 'success', position: 'top' });
    t.present();
  }

  async logout() {
    const a = await this.alert.create({
      header: 'Cerrar sesión',
      message: '¿Desea salir? El carrito se conservará.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Salir', handler: () => { this.auth.logout(); this.router.navigateByUrl('/welcome', { replaceUrl: true }); } }
      ]
    });
    a.present();
  }
}
