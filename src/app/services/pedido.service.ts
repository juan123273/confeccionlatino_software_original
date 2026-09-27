// src/app/services/pedido.service.ts
import { Injectable, inject } from '@angular/core';
import {
  Firestore, collection, addDoc, collectionData,
  doc, updateDoc, query, where
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PedidoService {
  private firestore = inject(Firestore);

  // Convierte la imagen a Base64 (comprimida) para guardarla en Firestore
  async imagenABase64(archivo: File): Promise<string> {
    return new Promise((resolve) => {
      const img = new Image();
      const reader = new FileReader();

      reader.onload = (e: any) => {
        img.src = e.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const maxAncho = 600; // ancho máximo pequeño para que quepa en Firestore
          const escala = maxAncho / img.width;
          canvas.width = img.width > maxAncho ? maxAncho : img.width;
          canvas.height = img.width > maxAncho ? img.height * escala : img.height;

          const ctx = canvas.getContext('2d')!;
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          // Calidad 0.5 (50%) para reducir peso; devuelve el string Base64
          const base64 = canvas.toDataURL('image/jpeg', 0.5);
          resolve(base64);
        };
      };
      reader.readAsDataURL(archivo);
    });
  }

  crearPedido(pedido: any) {
    return addDoc(collection(this.firestore, 'pedidos'), {
      ...pedido,
      estado: 'corte',
      corte: false, costura: false, acabado: false, entregado: false,
      fechaRegistro: new Date()
    });
  }

  pedidosCliente(uid: string): Observable<any[]> {
    const q = query(collection(this.firestore, 'pedidos'),
      where('clienteUid', '==', uid));
    return collectionData(q, { idField: 'id' });
  }

  todosPedidos(): Observable<any[]> {
    return collectionData(collection(this.firestore, 'pedidos'), { idField: 'id' });
  }

  actualizarAvance(id: string, campo: string, valor: boolean) {
    return updateDoc(doc(this.firestore, 'pedidos', id), { [campo]: valor });
  }

  editarPedido(id: string, cambios: any) {
  return updateDoc(doc(this.firestore, 'pedidos', id), cambios);
  }

}