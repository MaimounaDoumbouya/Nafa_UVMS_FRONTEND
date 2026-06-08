import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CommandeUV, CommandeUVCreate } from '../models/commande';
import { Partenaire } from '../models/partenaire';
import { Deblocage } from '../models/deblocage';
import { environment } from '../../../environments/environment';
import { ModePaiement } from '../models/mode-paiement';
import { Banque } from '../models/banque';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CommandeUVService {

  private apiUrl = `${environment.apiUrl}/commande_uv`;
  private partenaireUrl = `${environment.apiUrl}/partenaires`;
  private deblocageUrl = `${environment.apiUrl}/deblocages`;
  private modePaiementUrl = `${environment.apiUrl}/mode-paiements`;
  private banqueUrl = `${environment.apiUrl}/banques`;


  constructor(private http: HttpClient) {}

   getAll(page: number = 1): Observable<{data: CommandeUV[], current_page: number, last_page: number}> {
    return this.http.get<any>(`${this.apiUrl}?page=${page}`).pipe(
      map((res: any) => ({
        data: Array.isArray(res.data) ? res.data : [],
        current_page: res.current_page ?? 1,
        last_page: res.last_page ?? 1
      }))
    );
  }


  create(data: CommandeUVCreate): Observable<CommandeUV> {
    return this.http.post<CommandeUV>(this.apiUrl, data);
  }

  update(id: number, data: Partial<CommandeUV>): Observable<CommandeUV> {
    return this.http.put<CommandeUV>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  
  cancel(id: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}/annuler`, {});
  }

  getById(id: number): Observable<CommandeUV> {
    return this.http.get<CommandeUV>(`${this.apiUrl}/${id}`);
  }

// Listes deroulantes

  getAllPartenaireWithoutPagination(): Observable<Partenaire[]> {
    return this.http.get<Partenaire[]>(`${this.partenaireUrl}/liste`);
  }

  getAllModesPaiementWithoutPagination(): Observable<ModePaiement[]> {
    return this.http.get<ModePaiement[]>(`${this.modePaiementUrl}/liste`);
  }

    
  getAllWithoutPagination() {
  return this.http.get<Banque[]>(`${this.banqueUrl}/all`);
}



}
