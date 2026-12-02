import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cartOutline, addOutline, removeOutline, trashOutline, logOutOutline,
  checkmarkCircle, arrowForward, personCircleOutline, fastFoodOutline } from 'ionicons/icons';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IonApp, IonRouterOutlet],
  template: `<ion-app><ion-router-outlet></ion-router-outlet></ion-app>`
})
export class AppComponent {
  constructor() {
    addIcons({ cartOutline, addOutline, removeOutline, trashOutline, logOutOutline,
      checkmarkCircle, arrowForward, personCircleOutline, fastFoodOutline });
  }
}
