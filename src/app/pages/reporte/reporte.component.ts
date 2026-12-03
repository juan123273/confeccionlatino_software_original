// src/app/pages/reporte/reporte.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PedidoService } from '../../services/pedido.service';
import { BehaviorSubject, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-reporte',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reporte.component.html',
  styleUrls: ['./reporte.component.css']
})
export class ReporteComponent {
  private pedidoSrv = inject(PedidoService);

  // Mes seleccionado, por defecto el mes actual (formato "2026-07")
  mesSeleccionado = new Date().toISOString().slice(0, 7);
  mes$ = new BehaviorSubject<string>(this.mesSeleccionado);

  cambiarMes(valor: string) {
    this.mesSeleccionado = valor;
    this.mes$.next(valor);
  }

  private pedidosTodos$ = this.pedidoSrv.todosPedidos();

  // Pedidos SOLO del mes elegido
  pedidosDelMes$ = combineLatest([this.pedidosTodos$, this.mes$]).pipe(
    map(([pedidos, mes]) =>
      pedidos.filter(p => this.obtenerMes(p.fechaRegistro) === mes)
    )
  );

  // Resumen del mes
  resumen$ = this.pedidosDelMes$.pipe(
    map(pedidos => ({
      totalPedidos: pedidos.length,
      totalDinero: pedidos.reduce((s, p) => s + (p.total || 0), 0),
      polos: pedidos.filter(p => p.tipo === 'polo')
        .reduce((s, p) => s + (p.cantidad || 0), 0),
      busos: pedidos.filter(p => p.tipo === 'buso')
        .reduce((s, p) => s + (p.cantidad || 0), 0),
      entregados: pedidos.filter(p => p.entregado === true).length,
      enProceso: pedidos.filter(p => p.entregado !== true).length
    }))
  );

  // Convierte fechaRegistro (Timestamp de Firestore o Date) a "2026-07"
  obtenerMes(fecha: any): string {
    if (!fecha) return '';
    const d = fecha.toDate ? fecha.toDate() : new Date(fecha);
    const anio = d.getFullYear();
    const mes = String(d.getMonth() + 1).padStart(2, '0');
    return `${anio}-${mes}`;
  }

  // Muestra la fecha bonita en la tabla
  fechaBonita(fecha: any): string {
    if (!fecha) return '-';
    const d = fecha.toDate ? fecha.toDate() : new Date(fecha);
    return d.toLocaleDateString('es-PE');
  }
  imprimirReporte() {
    window.print();
  }
}