import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private http = inject(HttpClient);
  
private baseUrl = 'http://192.168.1.10:3000/api/admin';

private apiGorrasUrl = `${this.baseUrl}/gorras`;
private apiUsuariosUrl = `${this.baseUrl}/usuarios`;
private apiProveedoresUrl = `${this.baseUrl}/proveedores`;
private apiOrdenesUrl = `${this.baseUrl}/ordenes`;
private apiReportesUrl = `${this.baseUrl}/reportes`;


  getGorras(): Observable<any[]> { return this.http.get<any[]>(this.apiGorrasUrl); }
  agregarGorra(gorra: any): Observable<any> { return this.http.post(this.apiGorrasUrl, gorra); }
  eliminarGorra(id: number): Observable<any> { return this.http.delete(`${this.apiGorrasUrl}/${id}`); }
  actualizarGorra(id: number, gorra: any): Observable<any> { return this.http.put(`${this.apiGorrasUrl}/${id}`, gorra); }

 
  getUsuarios(): Observable<any[]> { return this.http.get<any[]>(this.apiUsuariosUrl); }
  eliminarUsuario(id: number): Observable<any> { return this.http.delete(`${this.apiUsuariosUrl}/${id}`); }

  //PROVEEDORES
  getProveedores(): Observable<any[]> { return this.http.get<any[]>(this.apiProveedoresUrl); }
  agregarProveedor(p: any): Observable<any> { return this.http.post(this.apiProveedoresUrl, p); }
  actualizarProveedor(id: number, p: any): Observable<any> { return this.http.put(`${this.apiProveedoresUrl}/${id}`, p); }
  eliminarProveedor(id: number): Observable<any> { return this.http.delete(`${this.apiProveedoresUrl}/${id}`); }

  
  getOrdenes(): Observable<any[]> { 
    return this.http.get<any[]>(this.apiOrdenesUrl); 
  }

  
  getInventarioBajo(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiReportesUrl}/inventario-bajo`);
  }

  getClientesVIP(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiReportesUrl}/clientes-vip`);
  }
}