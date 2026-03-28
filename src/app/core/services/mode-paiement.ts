import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ModePaiement, ModePaiementCreate } from '../models/mode-paiement';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ModePaiementService {

  private apiUrl = `${environment.apiUrl}/mode-paiements`;

  constructor(private http: HttpClient) {}

  //Liste les modes de paiements
  getAll(page: number = 1): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}?page=${page}`);
  }

  //Mode paiement par id
  getById(id: number): Observable<ModePaiement> {
    return this.http.get<ModePaiement>(`${this.apiUrl}/${id}`);
  }

  //Ajouter un mode de paiement
  create(data: ModePaiementCreate): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  //Modifier un mode de paiement
  update(id: number, data: Partial<ModePaiementCreate>): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  //Supprimer un mode de paiement
  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
    
}
