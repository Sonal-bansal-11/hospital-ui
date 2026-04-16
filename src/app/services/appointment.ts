import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  // 🚨 Ensure port matches your .NET API
  private apiUrl = 'https://localhost:7198/api/Appointments';

  constructor(private http: HttpClient) { }

  bookAppointment(bookingData: any): Observable<any> {
    return this.http.post(this.apiUrl, bookingData);
  }

  // To show in the Patient's profile later
  getMyAppointments(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/my`);
  }
}