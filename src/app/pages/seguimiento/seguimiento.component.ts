// src/app/pages/seguimiento/seguimiento.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PedidoService } from '../../services/pedido.service';
import { AuthService } from '../../services/auth.service';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-seguimiento',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './seguimiento.component.html',
  styleUrls: ['./seguimiento.component.css']
})
export class SeguimientoComponent {
  private pedidoSrv = inject(PedidoService);
  private authSrv = inject(AuthService);

  etapas = ['corte', 'costura', 'acabado', 'entregado'];

  // Pedido seleccionado para mostrar su factura
  facturaActiva: any = null;

  pedidos$: Observable<any[]> = this.authSrv.user$.pipe(
    switchMap(u => u ? this.pedidoSrv.pedidosCliente(u.uid) : of([]))
  );

  // Genera un número de factura a partir del id del pedido
  numeroFactura(p: any): string {
    const base = (p.id || '00000000').toString().replace(/\D/g, '').slice(-5).padStart(5, '0');
    return 'F001-' + base;
  }

  // Fecha legible de hoy
  fechaHoy(): string {
    const meses = ['enero','febrero','marzo','abril','mayo','junio',
                   'julio','agosto','septiembre','octubre','noviembre','diciembre'];
    const d = new Date();
    return `${d.getDate()} de ${meses[d.getMonth()]} de ${d.getFullYear()}`;
  }

  // Nombre legible del producto
  nombreProducto(p: any): string {
    return p.tipo === 'buso' ? 'Buzo' : 'Polo';
  }

  precioUnitario(p: any): number {
    if (!p.cantidad || p.cantidad === 0) return 0;
    return p.total / p.cantidad;
  }

  verFactura(p: any) {
    this.facturaActiva = p;
  }

  cerrarFactura() {
    this.facturaActiva = null;
  }

  imprimir() {
    window.print();
  }
}