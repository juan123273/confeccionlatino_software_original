// src/app/app.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class App {
  private auth = inject(AuthService);
  private router = inject(Router);
  user$ = this.auth.user$;
  rol = '';

  constructor() {
    this.user$.subscribe(async u => {
      this.rol = u ? await this.auth.obtenerRol(u.uid) : '';
    });
  }

  async salir() {
    await this.auth.logout();
    this.router.navigate(['/login']);
  }
}