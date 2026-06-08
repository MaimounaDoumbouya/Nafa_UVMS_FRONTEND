import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ReceptionUv } from '../models/reception';
import { environment } from '../../../environments/environment';
import { Partenaire } from '../models/partenaire';

@Injectable({
  providedIn: 'root'
})
export class ReceptionUvService {
  private apiUrl = `${environment.apiUrl}/receptions-uv`;
  private partenaireUrl = `${environment.apiUrl}/partenaires`;

  constructor(private http: HttpClient) {}

 
   getAll(page: number = 1): Observable<{data: ReceptionUv[], current_page:number, last_page:number}> {
    return this.http.get<any>(`${this.apiUrl}?page=${page}`);
  }

  getByCommande(commandeId: number): Observable<any> {
    const params = new HttpParams().set('commande_uv_id', commandeId.toString());
    return this.http.get<any>(this.apiUrl, { params });
  }


  create(data: Partial<ReceptionUv>): Observable<{ message: string; data: ReceptionUv }> {
    return this.http.post<{ message: string; data: ReceptionUv }>(this.apiUrl, data);
  }


  update(id: number, data: Partial<ReceptionUv>): Observable<ReceptionUv> {
    return this.http.put<ReceptionUv>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getById(id: number): Observable<ReceptionUv> {
    return this.http.get<ReceptionUv>(`${this.apiUrl}/${id}`);
  }

  //Liste deroulante Partenaire 
  getAllPartenaireWithoutPagination(): Observable<Partenaire[]> {
      return this.http.get<Partenaire[]>(`${this.partenaireUrl}/liste`);
  }
  
  annuler(id: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}/annuler`, {});
  }
}
