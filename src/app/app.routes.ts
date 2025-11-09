import { Routes } from '@angular/router';
import { Home } from './home';
import { About } from './about';

export const appRoutes: Routes = [
  { path: '', component: Home },         // ruta por defecto
  { path: 'about', component: About },   // ruta /about
  // { path: '**', redirectTo: '' }         // cualquier otra, redirige a Home
];
