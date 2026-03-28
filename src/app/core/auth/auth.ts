import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private api = environment.apiUrl;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  // LOGIN
  login(email: string, password: string): Observable<any> {

    return this.http.post(`${this.api}/login`, {
      email,
      password
    }).pipe(

      tap((res: any) => {

        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));

      })

    );
  }

  // LOGOUT
  logout(): void {

  this.http.post(`${this.api}/logout`, {}).subscribe({
    next: () => {
      this.clearSession();
    },
    error: () => {
      this.clearSession();
    }
  });

}

private clearSession() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  this.router.navigate(['/login']);
}



  // CHECK LOGIN
  isLoggedIn(): boolean {

    return !!localStorage.getItem('token');

  }

  // GET USER
  getUser() {

    return JSON.parse(localStorage.getItem('user') || '{}');

  }

}
