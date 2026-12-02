import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'welcome', pathMatch: 'full' },
  { path: 'welcome', loadComponent: () => import('./pages/welcome.page').then(m => m.WelcomePage) },
  { path: 'login', loadComponent: () => import('./pages/login.page').then(m => m.LoginPage) },
  { path: 'catalog', canActivate: [authGuard], loadComponent: () => import('./pages/catalog.page').then(m => m.CatalogPage) },
  { path: 'product/:id', canActivate: [authGuard], loadComponent: () => import('./pages/product-detail.page').then(m => m.ProductDetailPage) },
  { path: 'cart', canActivate: [authGuard], loadComponent: () => import('./pages/cart.page').then(m => m.CartPage) },
  { path: 'confirmation', canActivate: [authGuard], loadComponent: () => import('./pages/confirmation.page').then(m => m.ConfirmationPage) },
  { path: '**', redirectTo: 'welcome' }
];
