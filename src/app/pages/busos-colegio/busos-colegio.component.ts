// src/app/pages/busos-colegio/busos-colegio.component.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CatalogoService } from '../../services/catalogo.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-busos-colegio',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './busos-colegio.component.html',
  styleUrls: ['./busos-colegio.component.css']
})
export class BusosColegioComponent implements OnInit {
  private catalogoSrv = inject(CatalogoService);
  private authSrv = inject(AuthService);

  productos: any[] = [];
  esAdmin = false;

  mostrarForm = false;
  editandoId: string | null = null;
form = {
  nombre: '',
  buzo: '',
  precioBuzo: 0,
  uniformeMujer: '',
  precioMujer: 0,
  uniformeVaron: '',
  precioVaron: 0
};

  async ngOnInit() {
    const usuario = await this.authSrv.usuarioActual();
    if (usuario) {
      const rol = await this.authSrv.obtenerRol(usuario.uid);
      this.esAdmin = rol === 'administrador';
    }
    this.catalogoSrv.listar().subscribe(datos => {
      this.productos = datos;
    });
  }

  abrirFormNuevo() {
    this.editandoId = null;
this.form = {
  nombre: '',
  buzo: '', precioBuzo: 0,
  uniformeMujer: '', precioMujer: 0,
  uniformeVaron: '', precioVaron: 0
};
    this.mostrarForm = true;
  }

  abrirFormEditar(p: any) {
    this.editandoId = p.id;
this.form = {
  nombre: p.nombre,
  buzo: p.buzo,
  precioBuzo: p.precioBuzo,
  uniformeMujer: p.uniformeMujer,
  precioMujer: p.precioMujer,
  uniformeVaron: p.uniformeVaron,
  precioVaron: p.precioVaron
};
    this.mostrarForm = true;
  }

  async subirFoto(event: any, campo: 'buzo' | 'uniformeMujer' | 'uniformeVaron') {
    const archivo = event.target.files[0];
    if (archivo) {
      this.form[campo] = await this.catalogoSrv.imagenABase64(archivo);
    }
  }

  async guardar() {
    if (!this.form.nombre) {
      alert('Escribe el nombre del colegio.');
      return;
    }
    if (this.editandoId) {
      await this.catalogoSrv.editar(this.editandoId, { ...this.form });
    } else {
      await this.catalogoSrv.agregar({ ...this.form });
    }
    this.mostrarForm = false;
  }

  cancelar() {
    this.mostrarForm = false;
  }

  async eliminar(p: any) {
    if (confirm(`¿Eliminar "${p.nombre}" del catálogo?`)) {
      await this.catalogoSrv.eliminar(p.id);
    }
  }
}