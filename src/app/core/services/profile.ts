import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface UserProfile {
  name: string;
  email: string;
  role: string;
}

export interface PasswordData {
  current_password: string;
  new_password: string;
  confirm_password: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  private api = environment.apiUrl

  constructor(private http: HttpClient) {}

  // Récupérer le profil
  getProfile(): Observable<UserProfile> {
    return this.http.get<UserProfile>(`${this.api}/profil`);
  }

  // Mettre à jour le profil
  updateProfile(data: UserProfile): Observable<any> {
    return this.http.put(`${this.api}/profil`, data);
  }

  // Changer le mot de passe
  changePassword(data: PasswordData): Observable<any> {
    return this.http.put(`${this.api}/profil/password`, data);
  }
}


