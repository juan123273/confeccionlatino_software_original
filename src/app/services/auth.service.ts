// src/app/services/auth.service.ts
import { Injectable, inject } from '@angular/core';
import {
  Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, user
} from '@angular/fire/auth';
import { Firestore, doc, setDoc, getDoc } from '@angular/fire/firestore';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private auth = inject(Auth);
  private firestore = inject(Firestore);
  user$ = user(this.auth);

  async registrar(nombreCompleto: string, email: string, password: string,
                  rol: 'cliente' | 'administrador' = 'cliente') {
    const cred = await createUserWithEmailAndPassword(this.auth, email, password);
    await setDoc(doc(this.firestore, 'usuarios', cred.user.uid), {
      nombreCompleto, email, rol, creado: new Date()
    });
    return cred;
  }

  login(email: string, password: string) {
    return signInWithEmailAndPassword(this.auth, email, password);
  }

  logout() {
    return signOut(this.auth);
  }

  async obtenerRol(uid: string): Promise<string> {
    const snap = await getDoc(doc(this.firestore, 'usuarios', uid));
    return snap.exists() ? snap.data()['rol'] : 'cliente';
  }

  async usuarioActual() {
    return await firstValueFrom(this.user$);
  }

  async datosUsuario(uid: string) {
    const snap = await getDoc(doc(this.firestore, 'usuarios', uid));
    return snap.exists() ? snap.data() : null;
  }
}