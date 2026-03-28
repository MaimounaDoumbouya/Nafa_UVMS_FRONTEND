import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Banque, BanqueCreate } from '../models/banque';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BanqueService {
  private apiUrl = `${environment.apiUrl}/banques`;

  constructor(private http: HttpClient) {}

  getAll(page: number = 1): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}?page=${page}`);
  }

  getById(id: number): Observable<Banque> {
    return this.http.get<Banque>(`${this.apiUrl}/${id}`);
  }

  create(data: BanqueCreate): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  update(id: number, data: Partial<BanqueCreate>): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
