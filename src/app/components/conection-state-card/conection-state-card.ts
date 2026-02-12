import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-conection-state-card',
  imports: [],
  templateUrl: './conection-state-card.html',
  styleUrl: './conection-state-card.css',
})
export class ConectionStateCard {
  isConnected = signal(false);
  reconnectionAttempts = signal(0);

  errorMessage = computed(
    () => `Error de autenticacion en MySQL (puerto 6432) - intento #${this.reconnectionAttempts()}`,
  );

  toggleConnection() {
    this.isConnected.update((connected) => !connected);

    if (this.isConnected()) {
      this.reconnectionAttempts.update((attempts) => attempts + 1);
    }
  }
}
