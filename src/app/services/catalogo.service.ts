// src/app/services/catalogo.service.ts
import { Injectable, inject } from '@angular/core';
import {
  Firestore, collection, addDoc, collectionData,
  doc, updateDoc, deleteDoc
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CatalogoService {
  private firestore = inject(Firestore);

  imagenABase64(archivo: File): Promise<string> {
    return new Promise((resolve) => {
      const img = new Image();
      const reader = new FileReader();
      reader.onload = (e: any) => {
        img.src = e.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const maxAncho = 500;
          const escala = maxAncho / img.width;
          canvas.width = img.width > maxAncho ? maxAncho : img.width;
          canvas.height = img.width > maxAncho ? img.height * escala : img.height;
          const ctx = canvas.getContext('2d')!;
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.5));
        };
      };
      reader.readAsDataURL(archivo);
    });
  }

  agregar(colegio: any) {
    return addDoc(collection(this.firestore, 'catalogo'), colegio);
  }

  listar(): Observable<any[]> {
    return collectionData(collection(this.firestore, 'catalogo'), { idField: 'id' });
  }

  editar(id: string, cambios: any) {
    return updateDoc(doc(this.firestore, 'catalogo', id), cambios);
  }

  eliminar(id: string) {
    return deleteDoc(doc(this.firestore, 'catalogo', id));
  }
}