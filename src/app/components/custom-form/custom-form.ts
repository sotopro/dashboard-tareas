import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-custom-form',
  imports: [FormsModule],
  templateUrl: './custom-form.html',
  styleUrl: './custom-form.css',
})
export class CustomForm {
  nuevoUsuario: string = '';
  nuevaPassword: string = '';
  puertoPersonalizado: number = 3306;
  hostPersonalizado: string = 'localhost';

  get formularioValido(): boolean {
    return this.nuevoUsuario.trim().length > 0 && this.nuevaPassword.trim().length >= 6;
  }

  aplicarConfiguracion() {
    console.log('Aplicando configuración...', {
      usuario: this.nuevoUsuario,
      puerto: this.puertoPersonalizado,
    });
  }
}
