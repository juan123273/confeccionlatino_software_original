// src/app/pages/reserva/reserva.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PedidoService } from '../../services/pedido.service';
import { PreciosService } from '../../services/precios.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-reserva',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reserva.component.html',
  styleUrls: ['./reserva.component.css']
})
export class ReservaComponent {
  private pedidoSrv = inject(PedidoService);
  private preciosSrv = inject(PreciosService);
  private authSrv = inject(AuthService);

  datos = {
    nombreCompleto: '',
    celular: '',
    tipo: 'buso',
    opcion: 'walon',
    cantidad: 1,
    tallas: '',
    fecha: '',
    especificaciones: ''
  };
  archivos: File[] = [];
  total = 0;
  enviando = false;
  exito = false;

  numeroYape = '959724129';           // <-- cambia por el número de la dueña
  whatsappLink = 'https://wa.me/51987456123'; // <-- cambia por el WhatsApp real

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

  cambiarTipo() {
    this.datos.opcion = this.datos.tipo === 'buso' ? 'walon' : 'sublimado_solo';
    this.calcular();
  }

  calcular() {
    this.total = this.preciosSrv.calcularTotal(
      this.datos.tipo, this.datos.opcion, this.datos.cantidad
    );
  }

  onArchivos(event: any) {
    this.archivos = Array.from(event.target.files).slice(0, 2) as File[];
  }

  async registrar() {
    this.calcular();
    if (!this.datos.nombreCompleto || !this.datos.celular) {
      alert('Completa tu nombre y celular.');
      return;
    }
    this.enviando = true;
    try {
      const usuario = await this.authSrv.usuarioActual();
      const urls: string[] = [];
      for (const f of this.archivos) {
        urls.push(await this.pedidoSrv.imagenABase64(f));
      }
      await this.pedidoSrv.crearPedido({
        ...this.datos,
        total: this.total,
        imagenes: urls,
        clienteUid: usuario!.uid
      });
      this.exito = true;
    } catch (e) {
      alert('Ocurrió un error al registrar. Intenta de nuevo.');
    } finally {
      this.enviando = false;
    }
  }


}