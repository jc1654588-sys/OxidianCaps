import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminService } from '../../services/admin';
import * as XLSX from 'xlsx';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class AdminComponent implements OnInit {
  private adminService = inject(AdminService);
  private router = inject(Router);

  adminName: string = 'Administrador';
  seccionActual: 'productos' | 'usuarios' | 'proveedores' | 'ordenes' | 'reportes' = 'productos';
  mostrarFormulario: boolean = false;
  editando: boolean = false;

  gorras: any[] = [];
  usuarios: any[] = [];
  proveedores: any[] = [];
  ordenes: any[] = [];

  
  datosInventario: any[] = [];
  datosClientes: any[] = [];

  idGorraSeleccionada: number | null = null;
  idProveedorSeleccionado: number | null = null;

  nuevaGorra = { nombre: '', descripcion: '', precio: 0, stock: 0, imagen_url: '', id_marca: 1, id_categoria: 1 };
  nuevoProveedor = { nombre_empresa: '', rfc: '', nombre_contacto: '', telefono: '', calle: '', numero: '', colonia: '', ciudad: '', estado: '', cp: 0 };

  ngOnInit() {
    this.obtenerGorras();
    this.obtenerUsuarios();
    this.obtenerProveedores();
    this.obtenerOrdenes();
    const user = JSON.parse(localStorage.getItem('usuario') || '{}');
    if (user.nombre) this.adminName = user.nombre;
  }

  cambiarSeccion(seccion: 'productos' | 'usuarios' | 'proveedores' | 'ordenes' | 'reportes') {
    this.seccionActual = seccion;
    this.mostrarFormulario = false;
    
    if (seccion === 'ordenes') {
      this.obtenerOrdenes();
    }
    
    
    if (seccion === 'reportes') {
      this.obtenerReportes();
    }
  }

  
  obtenerReportes() {
   
    this.adminService.getInventarioBajo().subscribe({
      next: (data) => this.datosInventario = data,
      error: (e) => console.error('Error al obtener stock bajo:', e)
    });

    this.adminService.getClientesVIP().subscribe({
      next: (data) => this.datosClientes = data,
      error: (e) => console.error('Error al obtener clientes VIP:', e)
    });
  }

  
  exportarExcel(data: any[], nombreArchivo: string) {
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Reporte');
    XLSX.writeFile(wb, `${nombreArchivo}.xlsx`);
  }

  obtenerOrdenes() {
    this.adminService.getOrdenes().subscribe({
      next: (data) => this.ordenes = data,
      error: (e) => console.error(' Error al obtener órdenes:', e)
    });
  }

  verDetalleOrden(orden: any) {
    console.log("Detalles de la orden seleccionada:", orden);
    alert(`Revisando pedido ${orden.folio} de ${orden.cliente_nombre}`);
  }

  obtenerUsuarios() {
    this.adminService.getUsuarios().subscribe({
      next: (data) => this.usuarios = data,
      error: (e) => console.error(' Error al obtener usuarios:', e)
    });
  }

  borrarUsuario(id: number) {
    if (confirm('¿Eliminar usuario?')) {
      this.adminService.eliminarUsuario(id).subscribe({
        next: () => this.obtenerUsuarios(),
        error: (e) => console.error(' Error al borrar usuario:', e)
      });
    }
  }

  obtenerGorras() {
    this.adminService.getGorras().subscribe({
      next: (data) => this.gorras = data,
      error: (e) => console.error(' Error al obtener gorras:', e)
    });
  }

  abrirModalNuevo() {
    this.editando = false;
    this.idGorraSeleccionada = null;
    this.resetGorra();
    this.mostrarFormulario = true;
  }

  editar(gorra: any) {
    this.editando = true;
    this.idGorraSeleccionada = gorra.id_gorra;
    this.nuevaGorra = { ...gorra };
    this.mostrarFormulario = true;
  }

  guardarGorra() {
    if (this.editando && this.idGorraSeleccionada) {
      this.adminService.actualizarGorra(this.idGorraSeleccionada, this.nuevaGorra).subscribe({
        next: () => this.finGorra(),
        error: (e) => console.error(' Error al actualizar gorra:', e)
      });
    } else {
      this.adminService.agregarGorra(this.nuevaGorra).subscribe({
        next: () => this.finGorra(),
        error: (e) => console.error(' Error al agregar gorra:', e)
      });
    }
  }

  borrar(id: number) {
    if (confirm('¿Eliminar gorra?')) {
      this.adminService.eliminarGorra(id).subscribe({
        next: () => this.obtenerGorras(),
        error: (e) => console.error(' Error al borrar gorra:', e)
      });
    }
  }

  obtenerProveedores() {
    this.adminService.getProveedores().subscribe({
      next: (data) => this.proveedores = data,
      error: (e) => console.error(' Error proveedores:', e)
    });
  }

  guardarProveedor() {
    const datos = { ...this.nuevoProveedor, cp: Number(this.nuevoProveedor.cp) };
    if (this.editando && this.idProveedorSeleccionado) {
      this.adminService.actualizarProveedor(this.idProveedorSeleccionado, datos).subscribe({
        next: () => this.finProv(),
        error: (e) => console.error(' Error PUT:', e)
      });
    } else {
      this.adminService.agregarProveedor(datos).subscribe({
        next: () => this.finProv(),
        error: (e) => console.error(' Error POST:', e)
      });
    }
  }

  borrarProveedor(id: number) {
    if (confirm('¿Eliminar proveedor?')) {
      this.adminService.eliminarProveedor(id).subscribe({
        next: () => this.obtenerProveedores(),
        error: (e) => console.error(' Error DELETE:', e)
      });
    }
  }

  editarProveedor(p: any) {
    this.editando = true;
    this.idProveedorSeleccionado = p.id_proveedor;
    this.nuevoProveedor = { ...p };
    this.mostrarFormulario = true;
  }

  abrirModalProveedor() { this.editando = false; this.idProveedorSeleccionado = null; this.resetProv(); this.mostrarFormulario = true; }

  resetGorra() { this.nuevaGorra = { nombre: '', descripcion: '', precio: 0, stock: 0, imagen_url: '', id_marca: 1, id_categoria: 1 }; }
  finGorra() { this.mostrarFormulario = false; this.obtenerGorras(); this.resetGorra(); }

  resetProv() { this.nuevoProveedor = { nombre_empresa: '', rfc: '', nombre_contacto: '', telefono: '', calle: '', numero: '', colonia: '', ciudad: '', estado: '', cp: 0 }; }
  finProv() { this.mostrarFormulario = false; this.obtenerProveedores(); this.resetProv(); }

  logout() { localStorage.clear(); this.router.navigate(['/']); }
}