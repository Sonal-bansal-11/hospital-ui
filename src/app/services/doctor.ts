import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DoctorService {
  // 🚨 Ensure this matches your .NET port exactly
  private apiUrl = 'https://localhost:7198/api/Doctors'; 

  constructor(private http: HttpClient) { }

  getDoctors(specialization?: string, mode?: string): Observable<any[]> {
    let params = new HttpParams();
    if (specialization) params = params.set('specialization', specialization);
    if (mode) params = params.set('mode', mode);

    return this.http.get<any[]>(this.apiUrl, { params });
  }

  // We will use this in the next step when booking!
  getDoctorSlots(doctorId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${doctorId}/slots`);
  }
}