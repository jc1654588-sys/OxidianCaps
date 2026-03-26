import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { AdminService } from '../../services/admin';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './landing.html',
  styleUrl: './landing.css'
})
export class LandingComponent implements OnInit {
  private adminService = inject(AdminService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  gorras: any[] = [];
  fotosInstagram: any[] = [];
  isLoggedIn: boolean = false;
  isAdmin: boolean = false;

  constructor() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.verificarSesion();
      this.obtenerCatalogo();
      this.obtenerInstagram();
    });
  }

  ngOnInit() {
    this.verificarSesion();
    this.obtenerCatalogo();
    this.obtenerInstagram();
  }

  verificarSesion() {
    const token = localStorage.getItem('token');
    const usuarioJson = localStorage.getItem('usuario');
    if (!token || !usuarioJson) {
      this.isLoggedIn = false;
      this.isAdmin = false;
    } else {
      try {
        const usuario = JSON.parse(usuarioJson);
        this.isLoggedIn = true;
        this.isAdmin = (usuario.rol === 'admin');
      } catch (error) {
        this.isLoggedIn = false;
        this.isAdmin = false;
      }
    }
    this.cdr.detectChanges();
  }

  obtenerCatalogo() {
    this.adminService.getGorras().subscribe({
      next: (data) => {
        console.log('API RESPONSE:', data);
        this.gorras = [...data];
        this.cdr.detectChanges();
        console.log('VARIABLE GORRAS EN TS:', this.gorras.length);
      },
      error: (err) => {
        console.error('Error al cargar catálogo:', err);
        this.gorras = [];
        this.cdr.detectChanges();
      }
    });
  }


  obtenerInstagram() {
    fetch('http://localhost:3000/api/instagram-feed')
      .then(res => res.json())
      .then(data => {
        this.fotosInstagram = data;
        this.cdr.detectChanges();
      })
      .catch(err => {
        console.error('Error al cargar Instagram:', err);
        this.fotosInstagram = [];
      });
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    this.isLoggedIn = false;
    this.isAdmin = false;


    this.router.navigate(['/landing']).then(() => {
      this.obtenerCatalogo();
      this.obtenerInstagram();
    });
  }
}