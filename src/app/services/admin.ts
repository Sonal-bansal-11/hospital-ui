import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  // 🚨 Ensure this matches your .NET port
  private apiUrl = 'https://localhost:7198/api/Admin';

  constructor(private http: HttpClient) { }

  getDashboardStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/dashboard/stats`);
  }

getRecentAppointments(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/dashboard/recent`);
  }
}