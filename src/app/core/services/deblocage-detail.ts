import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DeblocageDetail } from '../models/deblocage-detail';
import { environment } from '../../../environments/environment';


@Injectable({ providedIn: 'root' })
export class DeblocageDetailService {

  private api = `${environment.apiUrl}/deblocage-details`;
  

  constructor(private http: HttpClient) {}

  getAll(page: number = 1): Observable<any> {
    return this.http.get<any>(`${this.api}?page=${page}`);
  }

  create(data: any): Observable<DeblocageDetail> {
    return this.http.post<DeblocageDetail>(this.api, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
  
}

