import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./features/landing/landing').then(m => m.Landing),
        pathMatch: 'full',
    },
    {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login').then(m => m.Login),
    },
    {
        path: 'signup',
        loadComponent: () => import('./features/auth/signup/signup').then(m => m.Signup),
    },
    {
        path: 'error',
        loadComponent: () => import('./features/error/error').then(m => m.Error),
    },
    {
        path: '**',
        redirectTo: 'error',
    },
];
