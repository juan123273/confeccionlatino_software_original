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

  async ingresar() {
    this.error = '';
    try {
      const cred = await this.auth.login(this.email, this.password);
      const rol = await this.auth.obtenerRol(cred.user.uid);
      this.router.navigate([rol === 'administrador' ? '/admin' : '/inicio']);
    } catch (e) {
      this.error = 'Correo o contraseña incorrectos.';
    }
  }
}