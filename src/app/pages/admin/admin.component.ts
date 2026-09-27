// src/app/pages/admin/admin.component.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PedidoService } from '../../services/pedido.service';
import { PreciosService } from '../../services/precios.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  private pedidoSrv = inject(PedidoService);
  private preciosSrv = inject(PreciosService);
  etapas = ['corte', 'costura', 'acabado', 'entregado'];

  todosPedidos: any[] = [];
  textoBusqueda = '';

  imagenGrande: string | null = null;
  editando: any = null;
  form = { tipo: '', opcion: '', tallas: '', fecha: '' };

  // Tiempo para bloquear el pedido después de entregado (2 minutos)
  private TIEMPO_BLOQUEO = 30 * 1000; // 2 minutos en milisegundos

  opcionesBuso = [
    { valor: 'walon', label: 'Walon - S/ 95' },
    { valor: 'poliester', label: 'Poliéster - S/ 115' },
    { valor: 'algodon', label: 'Algodón - S/ 120' }
  ];
  opcionesPolo = [
    { valor: 'sublimado_solo', label: 'Sublimado (solo polo) - S/ 55' },
    { valor: 'polialgodon_polo_short', label: 'Polialgodón (polo + short) - S/ 65' },
    { valor: 'sublimado_completo', label: 'Sublimado (polo + short + medias) - S/ 65' },
    { valor: 'polialgodon_completo', label: 'Polialgodón (polo + short + medias) - S/ 75' }
  ];

  ngOnInit() {
    this.pedidoSrv.todosPedidos().subscribe(pedidos => {
      this.todosPedidos = pedidos;
    });

    // Revisa cada 10 segundos para aplicar el bloqueo automático por tiempo
    setInterval(() => {
      // Este intervalo mantiene la vista actualizada para el bloqueo por tiempo
    }, 10000);
  }

  // Lista filtrada según la búsqueda
  get pedidosFiltrados() {
    const texto = this.textoBusqueda.toLowerCase();
    return this.todosPedidos.filter(p =>
      (p.nombreCompleto || '').toLowerCase().includes(texto)
    );
  }

  get totalDinero() {
    return this.todosPedidos.reduce((sum, p) => sum + (p.total || 0), 0);
  }
  get cantidadPolos() {
    return this.todosPedidos.filter(p => p.tipo === 'polo').reduce((s, p) => s + (p.cantidad || 0), 0);
  }
  get cantidadBusos() {
    return this.todosPedidos.filter(p => p.tipo === 'buso').reduce((s, p) => s + (p.cantidad || 0), 0);
  }

  trackPorId(index: number, pedido: any) {
    return pedido.id;
  }

  // ===== IMAGEN GRANDE =====
  ampliarImagen(img: string) { this.imagenGrande = img; }
  cerrarImagen() { this.imagenGrande = null; }

  // ===== EDITAR =====
  abrirEdicion(p: any) {
    this.editando = p;
    this.form = { tipo: p.tipo, opcion: p.opcion, tallas: p.tallas, fecha: p.fecha };
  }
  cambiarTipoEdicion() {
    this.form.opcion = this.form.tipo === 'buso' ? 'walon' : 'sublimado_solo';
  }
  async guardarEdicion() {
    const nuevoTotal = this.preciosSrv.calcularTotal(
      this.form.tipo, this.form.opcion, this.editando.cantidad
    );
    await this.pedidoSrv.editarPedido(this.editando.id, {
      tipo: this.form.tipo,
      opcion: this.form.opcion,
      tallas: this.form.tallas,
      fecha: this.form.fecha,
      total: nuevoTotal
    });
    this.editando = null;
  }
  cancelarEdicion() { this.editando = null; }

  // ===== BLOQUEO POR TIEMPO =====
  // Devuelve true si ya pasaron 2 minutos desde que se marcó entregado
  estaBloqueadoPorTiempo(pedido: any): boolean {
    if (!pedido.entregado || !pedido.horaEntregado) return false;
    return (Date.now() - pedido.horaEntregado) >= this.TIEMPO_BLOQUEO;
  }

  // ===== ETAPAS EN ORDEN =====
  puedeModificar(pedido: any, etapa: string): boolean {
    // Si ya pasaron 2 minutos desde entregado, nada se puede tocar
    if (this.estaBloqueadoPorTiempo(pedido)) return false;

    const indice = this.etapas.indexOf(etapa);
    const etapaAnterior = this.etapas[indice - 1];
    const etapaSiguiente = this.etapas[indice + 1];

    // Si la etapa NO está activa: para activarla, la anterior debe estar activa
    // (Corte no tiene anterior, así que siempre se puede activar)
    if (!pedido[etapa]) {
      if (indice === 0) return true;
      return pedido[etapaAnterior] === true;
    }

    // Si la etapa YA está activa: solo se puede desactivar si la siguiente NO está activa
    if (etapaSiguiente) {
      return pedido[etapaSiguiente] !== true;
    }
    return true;
  }

  toggle(pedido: any, etapa: string) {
    if (!this.puedeModificar(pedido, etapa)) {
      // Si está cerrado por tiempo, avisa distinto
      if (this.estaBloqueadoPorTiempo(pedido)) {
        alert('Este pedido ya fue entregado y está cerrado.');
      } else {
        alert('Debes seguir el orden: Corte → Costura → Acabado → Entregado.');
      }
      return;
    }

    // Cambio inmediato en la vista para que no espere ni salte
    pedido[etapa] = !pedido[etapa];

    // Si se marca "entregado", guarda la hora exacta
    if (etapa === 'entregado' && pedido[etapa]) {
      const ahora = Date.now();
      pedido.horaEntregado = ahora;
      this.pedidoSrv.editarPedido(pedido.id, {
        entregado: true,
        horaEntregado: ahora
      });
    } else if (etapa === 'entregado' && !pedido[etapa]) {
      // Si se desmarca entregado, borra la hora
      pedido.horaEntregado = null;
      this.pedidoSrv.editarPedido(pedido.id, {
        entregado: false,
        horaEntregado: null
      });
    } else {
      // Cualquier otra etapa
      this.pedidoSrv.actualizarAvance(pedido.id, etapa, pedido[etapa]);
    }
  }

  imprimirHistorial() {
  window.print();
  }

}