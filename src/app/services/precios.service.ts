// src/app/services/precios.service.ts
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PreciosService {
  precios = {
    buso: { walon: 95, poliester: 115, algodon: 120 },
    polo: {
      sublimado_solo: 55,
      polialgodon_polo_short: 65,
      sublimado_completo: 65,
      polialgodon_completo: 75
    }
  };

  calcularTotal(tipo: string, opcion: string, cantidad: number): number {
    const unitario = tipo === 'buso'
      ? (this.precios.buso as any)[opcion]
      : (this.precios.polo as any)[opcion];
    return (unitario || 0) * (cantidad || 0);
  }
}