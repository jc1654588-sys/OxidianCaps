import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import * as XLSX from 'xlsx';

@Component({
  selector: 'app-reportes',
  templateUrl: './reportes.html',
  styleUrls: ['./reportes.css']
})
export class ReportesComponent implements OnInit {
  datosInventario: any[] = [];
  datosClientes: any[] = [];

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.cargarReportes();
  }

  cargarReportes() {
    
    this.http.get('${this.apiReportesUrl}/inventario-bajo')
      .subscribe((data: any) => this.datosInventario = data);

   
    this.http.get('${this.apiReportesUrl}/clientes-vip')
      .subscribe((data: any) => this.datosClientes = data);
  }

  exportarExcel(data: any[], nombreArchivo: string) {
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Reporte');
    XLSX.writeFile(wb, `${nombreArchivo}.xlsx`);
  }
}