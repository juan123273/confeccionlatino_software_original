// src/app/pages/login/login.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  error = '';
  cargando = false;
  mostrarPassword = false;

  alternarPassword() {
    this.mostrarPassword = !this.mostrarPassword;
  }

  private validarCampos(): boolean {
    const correo = this.email.trim();
    if (!correo || !this.password) {
      this.error = 'Completa el correo y la contraseña.';
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      this.error = 'Ingresa un correo válido.';
      return false;
    }
    return true;
  }

  private mensajeDeError(e: any): string {
    switch (e?.code) {
      case 'auth/too-many-requests':
        return 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.';
      case 'auth/network-request-failed':
        return 'Error de conexión. Revisa tu internet.';
      default:
        return 'Correo o contraseña incorrectos.';
    }
  }

  async ingresar() {
    this.error = '';
    if (!this.validarCampos()) return;

    this.cargando = true;
    try {
      const cred = await this.auth.login(this.email.trim(), this.password);
      const rol = await this.auth.obtenerRol(cred.user.uid);
      this.router.navigate([rol === 'administrador' ? '/admin' : '/inicio']);
    } catch (e) {
      this.error = this.mensajeDeError(e);
    } finally {
      this.cargando = false;
    }
  }
}