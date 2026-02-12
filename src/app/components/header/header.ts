import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  companyName = signal('Fractal');
  user = signal('Daniel Soto');
  role = signal('Administrador');
  notifications = signal(3);
  isMenuOpen = signal(false);

  toggleMenu() {
    this.isMenuOpen.update((value) => !value);
  }

  signOut() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
      alert('Sesión cerrada exitosamente');
    }
  }

  showNotification() {
    alert(`Hola ${this.user()}, tienes ${this.notifications()} notificaciones pendientes.`);
  }
}
