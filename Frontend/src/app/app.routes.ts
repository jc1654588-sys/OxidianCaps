import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { RegistroComponent } from './components/registro/registro';
import { AdminComponent } from './components/admin/admin';
import { LandingComponent } from './components/landing/landing';
import { authGuard } from './auth.guard';

export const routes: Routes = [

  { path: '', component: LandingComponent },

  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },

  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [authGuard]
  },


  { path: '**', redirectTo: '' }
];