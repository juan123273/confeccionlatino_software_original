import { Component, inject, OnInit } from '@angular/core';
import { PedidoService } from '../../services/pedido.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  private pedidoSrv = inject(PedidoService);
  etapas = ['corte', 'costura', 'acabado', 'entregado'];

  todosPedidos: any[] = [];

  ngOnInit() {
    this.pedidoSrv.todosPedidos().subscribe(pedidos => {
      this.todosPedidos = pedidos;
    });
  }

  get pedidosFiltrados() {
    return this.todosPedidos;
  }

  get totalDinero() {
    return this.todosPedidos.reduce((sum, p) => sum + (p.total || 0), 0);
  }

  get cantidadPolos() {
    return this.todosPedidos
      .filter(p => p.tipo === 'polo')
      .reduce((s, p) => s + (p.cantidad || 0), 0);
  }

  toggle(pedido: any, etapa: string) {
    pedido[etapa] = !pedido[etapa];
    this.pedidoSrv.actualizarAvance(pedido.id, etapa, pedido[etapa]);
  }
}