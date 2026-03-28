import { Injectable } from '@angular/core';
import {
  CanActivate,
  Router
} from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {

    const token = localStorage.getItem('token');

    // Si connecté → OK
    if (token) {
      return true;
    }

    // Sinon → retour login
    this.router.navigate(['/login']);
    return false;
  }
}
