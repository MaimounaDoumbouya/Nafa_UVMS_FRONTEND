import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Deblocage, DeblocageCreate } from '../models/deblocage';

@Injectable({
  providedIn: 'root'
})
export class DeblocageService {

  private apiUrl = `${environment.apiUrl}/deblocages`;

  constructor(private http: HttpClient) {}

 //Liste des deblocage
  getAll(page: number = 1, perPage: number = 10): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}?page=${page}&per_page=${perPage}`);
  }

//Afficher un deblocage
  getById(id: number): Observable<Deblocage> {
    return this.http.get<Deblocage>(`${this.apiUrl}/${id}`);
  }

//Creer un deblocage
  create(data: DeblocageCreate): Observable<Deblocage> {
    return this.http.post<Deblocage>(this.apiUrl, data);
  }

//Modifier un deblocage
  update(
    id: number,
    data: Partial<DeblocageCreate>
  ): Observable<Deblocage> {
    return this.http.put<Deblocage>(`${this.apiUrl}/${id}`, data);
  }

// Valider un deblocage
  valider(id: number): Observable<Deblocage> {
    return this.http.post<Deblocage>(
      `${this.apiUrl}/${id}/valider`,
      {}
    );
  }
}
