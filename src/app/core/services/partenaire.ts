import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

import { Partenaire, PartenaireCreate } from '../models/partenaire';

@Injectable({
  providedIn: 'root'
})
export class PartenaireService {

  private apiUrl = `${environment.apiUrl}/partenaires`;

  constructor(private http: HttpClient) {}

  // =====================
  // LISTE
  // =====================
  getAll(page: number = 1, perPage: number = 10): Observable<any> {
    return this.http.get(`${this.apiUrl}?page=${page}&per_page=${perPage}`);
  }

  // =====================
  // DETAIL PARTENAIRE
  // =====================
  get(id: number): Observable<Partenaire> {
    return this.http.get<Partenaire>(`${this.apiUrl}/${id}`);
  }

  // =====================
  // RESUME / BALANCE (IMPORTANT)
  // =====================
  getResume(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}/resume`);
  }

  // =====================
  // CREATE
  // =====================
  create(data: PartenaireCreate): Observable<Partenaire> {
    return this.http.post<Partenaire>(this.apiUrl, data);
  }

  // =====================
  // UPDATE
  // =====================
  update(id: number, data: any): Observable<Partenaire> {
    return this.http.put<Partenaire>(`${this.apiUrl}/${id}`, data);
  }

  // =====================
  // ACTIVER
  // =====================
  activer(id: number): Observable<Partenaire> {
    return this.http.patch<Partenaire>(
      `${this.apiUrl}/${id}/activer`,
      {}
    );
  }

  // =====================
  // DESACTIVER
  // =====================
  desactiver(id: number): Observable<Partenaire> {
    return this.http.patch<Partenaire>(
      `${this.apiUrl}/${id}/desactiver`,
      {}
    );
  }
}