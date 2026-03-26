import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  email = '';
  password = '';

  private authService = inject(AuthService);
  private router = inject(Router);

  entrar() {
    const datos = { email: this.email, password: this.password };
    console.log("Enviando datos:", datos);

    this.authService.login(datos).subscribe({
      next: (res: any) => {
        console.log("Respuesta del servidor:", res);

        if (res && res.success) {

          localStorage.setItem('token', res.token);


          localStorage.setItem('usuario', JSON.stringify(res.user));

          alert('¡Bienvenido ' + res.user.nombre + '!');

          if (res.user.rol === 'admin') {
            this.router.navigate(['/admin']);
          } else {
            this.router.navigate(['/catalogo']);
          }
        } else {
          alert('Error: Credenciales incorrectas o respuesta inválida');
        }
      },
      error: (err) => {
        console.error("Error en el login:", err);
        const mensaje = err.error?.message || 'Error de conexión con el servidor';
        alert('Error: ' + mensaje);
      }
    });
  }

  irAlRegistro() {
    this.router.navigate(['/registro']);
  }
}