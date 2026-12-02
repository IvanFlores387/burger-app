import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastController, IonContent, IonHeader, IonToolbar, IonTitle, IonItem, IonInput,
  IonButton, IonList, IonIcon, IonButtons, IonBackButton } from '@ionic/angular/standalone';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, IonContent, IonHeader, IonToolbar, IonTitle, IonItem, IonInput,
    IonButton, IonList, IonIcon, IonButtons, IonBackButton],
  template: `
  <ion-header>
    <ion-toolbar color="primary">
      <ion-buttons slot="start"><ion-back-button defaultHref="/welcome"></ion-back-button></ion-buttons>
      <ion-title>Iniciar sesión</ion-title>
    </ion-toolbar>
  </ion-header>
  <ion-content class="ion-padding">
    <div class="fade-in" style="text-align:center;margin:2rem 0">
      <ion-icon name="person-circle-outline" color="primary" style="font-size:5rem"></ion-icon>
    </div>
    <form (ngSubmit)="login()">
      <ion-list inset>
        <ion-item>
          <ion-input label="Usuario" labelPlacement="floating" name="user" [(ngModel)]="username" required></ion-input>
        </ion-item>
        <ion-item>
          <ion-input label="Contraseña" labelPlacement="floating" type="password" name="pass" [(ngModel)]="password" required></ion-input>
        </ion-item>
      </ion-list>
      <ion-button expand="block" type="submit">Entrar</ion-button>
      <ion-button expand="block" fill="clear" (click)="guest()">Continuar como invitado</ion-button>
    </form>
  </ion-content>`
})
export class LoginPage {
  private auth = inject(AuthService);
  private router = inject(Router);
  private toast = inject(ToastController);
  username = '';
  password = '';

  async login() {
    if (this.auth.login(this.username, this.password)) {
      this.router.navigateByUrl('/catalog', { replaceUrl: true });
    } else {
      const t = await this.toast.create({ message: 'Usuario requerido y contraseña de al menos 4 caracteres', duration: 2000, color: 'danger', position: 'top' });
      t.present();
    }
  }

  guest() {
    this.auth.login('Invitado', 'guest');
    this.router.navigateByUrl('/catalog', { replaceUrl: true });
  }
}
