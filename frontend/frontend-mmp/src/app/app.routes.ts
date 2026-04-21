import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
    {
      path: '',
      loadComponent: () =>
        import('./pages/home/home').then(m => m.Home)
    }/*,
    {
      path: 'internships',
      loadComponent: () =>
        import('./pages/internships/internships').then(m => m.Internships)
    },
    {
      path: 'companies',
      loadComponent: () =>
        import('./pages/companies/companies').then(m => m.Companies)
    }*/
  ];
