import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PermissionService {

  private apiUrl = `${environment.apiUrl}/permissions`;

  permissions: any = {};

  constructor(private http: HttpClient) {}

  loadPermissions() {
    return this.http.get(this.apiUrl);
  }

  setPermissions(data: any) {
    this.permissions = data;
  }                 

  getPermissions() {
    return this.permissions;
  }
} 
