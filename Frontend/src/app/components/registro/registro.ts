import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class RegistroComponent {
  newUser = {
    nombre: '',
    appaterno: '',
    telefono: '',
    email: '',
    password: ''
  };


  constructor(private authService: AuthService, private router: Router) { }

  onRegistro() {
    console.log('Enviando a la DB:', this.newUser);


    this.authService.registrar(this.newUser).subscribe({
      next: (res) => {
        alert('✅ ¡Registro exitoso en Oxidian Caps!');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Error de registro:', err);
        alert(' No se pudo registrar: ' + (err.error?.message || 'Error de conexión'));
      }
    });
  }
}