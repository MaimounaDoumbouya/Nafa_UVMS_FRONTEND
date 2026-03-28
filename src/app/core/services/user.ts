import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { User, UserCreate, UserUpdate } from '../models/user';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {}

  getAll(page: number = 1): Observable<any> {
  return this.http.get<any>(`${this.apiUrl}?page=${page}`);
}


  getById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  create(data: UserCreate): Observable<User> {
    return this.http.post<User>(this.apiUrl, data);
  }

  update(id: number, data: UserUpdate): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, data);
  }

  toggleActivation(id: number): Observable<User> {
    return this.http.patch<User>(`${this.apiUrl}/${id}/toggle`, {});
  }

  changePassword(id: number, password: string): Observable<User> {
    return this.http.patch<User>(`${this.apiUrl}/${id}/password`, { password });
  }

    getRoles(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/roles`);
  }

    resetPassword(id: number, newPassword?: string): Observable<{ user: User; password: string }> {
    const body = newPassword ? { newPassword } : {};
    return this.http.post<{ user: User; password: string }>(
      `${this.apiUrl}/${id}/reset-password`,
      body
    );
  }


}
