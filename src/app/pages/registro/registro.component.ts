// src/app/pages/registro/registro.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  nombreCompleto = '';
  email = '';
  password = '';
  error = '';

  async crearCuenta() {
    this.error = '';

    // Campos vacíos
    if (!this.nombreCompleto || !this.email || !this.password) {
      this.error = 'Completa todos los campos.';
      return;
    }

    // El nombre debe empezar con letra y solo tener letras y espacios
    const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ][a-zA-ZáéíóúÁÉÍÓÚñÑ ]*$/;
    if (!regexNombre.test(this.nombreCompleto)) {
      this.error = 'El nombre debe empezar con una letra y solo puede tener letras (sin números ni signos).';
      return;
    }

    // El correo debe tener el formato nombre@gmail.com
    const regexCorreo = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!regexCorreo.test(this.email)) {
      this.error = 'El correo debe tener el formato nombre@gmail.com';
      return;
    }

    // La contraseña debe tener mínimo 6 caracteres
    if (this.password.length < 6) {
      this.error = 'La contraseña debe tener al menos 6 caracteres.';
      return;
    }

    // Si todo está bien, registra
    try {
      await this.auth.registrar(this.nombreCompleto, this.email, this.password, 'cliente');
      this.router.navigate(['/inicio']);
    } catch (e: any) {
      console.error(e);
      this.error = 'Error: ' + (e.code || e.message);
    }
  }
}