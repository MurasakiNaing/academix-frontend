import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './core/services/auth/auth.service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  if(!authService.isLoggedIn()) {
    router.navigate(['/login']);    
    return false;
  } 

  const userRole = authService.extractRole(localStorage.getItem('token')!);
  const url = state.url;
  
  if (url.startsWith('/admin') && userRole !== 'admin') {
    return false;
  }
  
  if (url.startsWith('/teacher') && userRole !== 'teacher') {
    return false;
  }

  if (url.startsWith('/student') && userRole !== 'student') {
    return false;
  }

  return true;
};
