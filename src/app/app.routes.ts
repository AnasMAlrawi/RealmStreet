import { Routes } from '@angular/router';
import { PageNotFound } from './pages/page-not-found/page-not-found';

export const routes: Routes = [
    {
        component:PageNotFound,
        path: "**",
    },
];
