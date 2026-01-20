import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../../features/auth/services/auth.service';

export const adminGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const user = authService.getCurrentUser();

    if (authService.isAuthenticated() && user?.userType === 'ADMIN') {
        return true;
    }

    if (authService.isAuthenticated()) {
        return router.parseUrl('/movies');
    }

    return router.parseUrl('/');
};

export const clientGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const user = authService.getCurrentUser();

    if (authService.isAuthenticated() && user?.userType === 'CLIENT') {
        return true;
    }

    if (authService.isAuthenticated()) {
        return router.parseUrl('/admin');
    }

    return router.parseUrl('/');
};
