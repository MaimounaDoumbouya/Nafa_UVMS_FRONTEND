import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LogAudit } from '../models/logs-audit';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LogAuditService {

  private apiUrl = `${environment.apiUrl}/log_audits`;

  constructor(private http: HttpClient) { }

  getLogs(page: number = 1): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}?page=${page}`);
  }

  // Récupérer un log spécifique par ID
  getLogById(id: number): Observable<LogAudit> {
    return this.http.get<LogAudit>(`${this.apiUrl}/${id}`);
  }
}
