import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly user = signal<string | null>(this.read());

  /** Inicio de sesión simulado: acepta cualquier usuario con contraseña de 4+ caracteres. */
  login(username: string, password: string): boolean {
    if (!username.trim() || password.length < 4) return false;
    this.user.set(username.trim());
    try { localStorage.setItem('user', username.trim()); } catch {}
    return true;
  }

  logout(): void {
    this.user.set(null);
    try { localStorage.removeItem('user'); } catch {}
  }

  isLoggedIn(): boolean {
    return this.user() !== null;
  }

  private read(): string | null {
    try { return localStorage.getItem('user'); } catch { return null; }
  }
}
