import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton, IonIcon } from '@ionic/angular/standalone';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [IonContent, IonButton, IonIcon, RouterLink],
  template: `
  <ion-content class="ion-padding">
    <div class="hero fade-in">
      <div class="logo">🍔</div>
      <h1>Burger App</h1>
      <p>Hamburguesas y bebidas al alcance de un toque.</p>
      <ion-button expand="block" color="primary" routerLink="/login">
        Comenzar <ion-icon slot="end" name="arrow-forward"></ion-icon>
      </ion-button>
    </div>
  </ion-content>`,
  styles: [`
    .hero { min-height: 90%; display: flex; flex-direction: column; justify-content: center; text-align: center; }
    .logo { font-size: 6rem; animation: bump 1.2s ease-in-out infinite; }
    h1 { color: var(--ion-color-primary); font-weight: 800; font-size: 2.2rem; margin: .5rem 0; }
    p { color: #555; margin-bottom: 2rem; }
  `]
})
export class WelcomePage {}
