import { Routes } from '@angular/router';
import { adminGuard, clientGuard } from './core/guards/role.guards';

export const routes: Routes = [
    {
        path: '',
        loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES)
    },
    {
        path: 'movies',
        loadChildren: () => import('./features/movies/movies.routes').then(m => m.MOVIE_ROUTES),
        canActivate: [clientGuard]
    },
    {
        path: 'admin',
        loadChildren: () => import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES),
        canActivate: [adminGuard]
    },
    {
        path: 'purchase',
        loadChildren: () => import('./features/purchasing/purchasing.routes').then(m => m.PURCHASING_ROUTES),
        canActivate: [clientGuard]
    },
    {
        path: 'home',
        redirectTo: 'movies',
        pathMatch: 'full'
    }
];
