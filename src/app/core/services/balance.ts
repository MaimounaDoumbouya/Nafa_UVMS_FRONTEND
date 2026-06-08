import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Balance } from '../models/balance';

@Injectable({
  providedIn: 'root'
})
export class BalanceService {

  private apiUrl = 'http://localhost:8000/api/balances';
  private reportUrl = 'http://localhost:8000/api/rapport/mouvements';

  constructor(private http: HttpClient) {}

  /**
   * =========================
   * BALANCES
   * =========================
   */

  // LISTE DES BALANCES (PAGINATION)
  getBalances(page: number = 1): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}?page=${page}`);
  }

  // DETAILS D'UNE BALANCE
  getBalanceById(id: number): Observable<Balance> {
    return this.http.get<Balance>(`${this.apiUrl}/${id}`);
  }

  /**
   * =========================
   * RAPPORT MOUVEMENTS EXCEL
   * =========================
   */

  // CONSTRUIRE URL RAPPORT
  private buildReportUrl(startDate: string = '', endDate: string = ''): string {
    return `${this.reportUrl}?start_date=${startDate}&end_date=${endDate}`;
  }

  // DOWNLOAD RAPPORT EXCEL (BLOB)
 downloadMouvementReport(
  startDate: string = '',
  endDate: string = ''
): Observable<Blob> {

  return this.http.get(
    this.buildReportUrl(startDate, endDate),
    {
      responseType: 'blob'
    }
  );
}
  /**
   * =========================
   * UTILITAIRE DOWNLOAD FILE
   * =========================
   */

  downloadFile(blob: Blob, filename: string): void {

    const file = new Blob([blob], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });

    const url = window.URL.createObjectURL(file);

    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();

    window.URL.revokeObjectURL(url);
  }
}