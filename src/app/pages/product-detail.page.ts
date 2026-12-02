import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastController, IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
  IonButton, IonIcon, IonChip, IonLabel, IonFooter } from '@ionic/angular/standalone';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CurrencyPipe, IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
    IonButton, IonIcon, IonChip, IonLabel, IonFooter],
  template: `
  <ion-header>
    <ion-toolbar color="primary">
      <ion-buttons slot="start"><ion-back-button defaultHref="/catalog"></ion-back-button></ion-buttons>
      <ion-title>Detalle</ion-title>
    </ion-toolbar>
  </ion-header>
  @if (product(); as p) {
    <ion-content class="ion-padding">
      <div class="hero fade-in"><span style="font-size:7rem">{{ p.emoji }}</span></div>
      <ion-chip color="secondary"><ion-label>{{ p.category }}</ion-label></ion-chip>
      <h1>{{ p.name }}</h1>
      <p>{{ p.description }}</p>
      <h2 class="price">{{ p.price | currency:'MXN':'symbol-narrow' }}</h2>
      <div class="qty">
        <ion-button fill="outline" (click)="qty.set(qty() > 1 ? qty() - 1 : 1)"><ion-icon slot="icon-only" name="remove-outline"></ion-icon></ion-button>
        <span>{{ qty() }}</span>
        <ion-button fill="outline" (click)="qty.set(qty() + 1)"><ion-icon slot="icon-only" name="add-outline"></ion-icon></ion-button>
      </div>
    </ion-content>
    <ion-footer class="ion-padding">
      <ion-button expand="block" color="tertiary" (click)="add(p)">
        Agregar {{ qty() }} por {{ p.price * qty() | currency:'MXN':'symbol-narrow' }}
      </ion-button>
    </ion-footer>
  }`,
  styles: [`
    .hero { background: #eaf6fb; border-radius: 16px; text-align: center; padding: 1.5rem; margin-bottom: 1rem; }
    h1 { font-weight: 800; color: var(--ion-color-primary); }
    .price { color: var(--ion-color-primary); font-weight: 800; }
    .qty { display: flex; align-items: center; gap: 1rem; justify-content: center; font-size: 1.5rem; font-weight: 700; }
  `]
})
export class ProductDetailPage implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private products = inject(ProductService);
  private cart = inject(CartService);
  private toast = inject(ToastController);
  product = signal<Product | undefined>(undefined);
  qty = signal(1);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.products.getById(id).subscribe(p => this.product.set(p));
  }

  async add(p: Product) {
    this.cart.add(p, this.qty());
    const t = await this.toast.create({ message: `${this.qty()} x ${p.name} agregado`, duration: 1200, color: 'success', position: 'top' });
    t.present();
    this.router.navigateByUrl('/catalog');
  }
}
