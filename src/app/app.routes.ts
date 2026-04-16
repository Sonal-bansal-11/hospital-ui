import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: 'auth', 
    loadComponent: () => import('./pages/auth/auth').then(m => m.AuthComponent) 
  },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.DashboardComponent) 
  },
  { 
    path: 'doctors', 
    loadComponent: () => import('./pages/doctors/doctors').then(m => m.DoctorsComponent) 
  },
  { 
    path: 'booking/:id', 
    loadComponent: () => import('./pages/booking/booking').then(m => m.BookingComponent) 
  },
  { 
    path: 'appointments', 
    loadComponent: () => import('./pages/appointments/appointments').then(m => m.AppointmentsComponent) 
  },
  { path: '', redirectTo: 'auth', pathMatch: 'full' }
];