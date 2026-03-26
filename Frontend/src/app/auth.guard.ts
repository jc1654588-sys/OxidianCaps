import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
    const router = inject(Router);
    const token = localStorage.getItem('token');
    const usuarioJson = localStorage.getItem('usuario');


    if (token && usuarioJson) {
        try {
            const usuario = JSON.parse(usuarioJson);


            if (usuario.rol === 'admin') {
                return true;
            } else {

                console.warn('Acceso denegado: No tienes permisos de administrador.');
                router.navigate(['/']);
                return false;
            }
        } catch (e) {

            localStorage.clear();
            router.navigate(['/login']);
            return false;
        }
    } else {

        router.navigate(['/login']);
        return false;
    }
};