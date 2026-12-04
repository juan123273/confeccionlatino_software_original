// src/app/pages/busos-colegio/busos-colegio.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-busos-colegio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './busos-colegio.component.html',
  styleUrls: ['./busos-colegio.component.css']
})
export class BusosColegioComponent {
  // Edita esta lista con tus modelos reales y sus imágenes
  productos = [
    {
      nombre: 'Agropecuario',
      precio: 95,
      buzo: 'agropecuario/buzos.png',
      uniformeMujer: 'agropecuario/uniformeMujer.png',
      uniformeVaron: 'agropecuario/uniformeVaron.png'
    },
    {
      nombre: 'Belén Osmay Pardo',
      precio: 110,
      buzo: 'belenOsmayPardo/buzos.png',
      uniformeMujer: 'belenOsmayPardo/uniformeMujer.png',
      uniformeVaron: 'belenOsmayPardo/uniformeVaron.png'
    },
    {
      nombre: 'Manuel Vivanco',
      precio: 120,
      buzo: 'manuelVivanco/buzos.png',
      uniformeMujer: 'manuelVivanco/uniformeMujer.png',
      uniformeVaron: 'manuelVivanco/uniformeVaron.png'
    },
    {
      nombre: 'Solaris',
      precio: 130,
      buzo: 'solaris/buzo.png',
      uniformeMujer: 'solaris/uniformeMujer.png',
      uniformeVaron: 'solaris/uniformeVaron.png'
    }
  ];
}