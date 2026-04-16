import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DoctorService } from '../../services/doctor';
import { Router } from '@angular/router'; // 1. Import Router

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './doctors.html',
  styleUrls: ['./doctors.css']
})
export class DoctorsComponent implements OnInit {
  doctors: any[] = [];
  isLoading = true;
  searchSpecialization: string = '';
  searchMode: string = '';

  constructor(
    private doctorService: DoctorService,
    private router: Router // 2. Inject Router
  ) {}

  ngOnInit(): void {
    this.loadDoctors();
  }

  loadDoctors() {
    this.isLoading = true;
    this.doctorService.getDoctors(this.searchSpecialization, this.searchMode).subscribe({
      next: (data) => {
        this.doctors = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load doctors', err);
        this.isLoading = false;
      }
    });
  }

  // 3. Add Booking Method
  goToBooking(doctorId: number) {
    this.router.navigate(['/booking', doctorId]);
  }

  applyFilters() { this.loadDoctors(); }
  clearFilters() { this.searchSpecialization = ''; this.searchMode = ''; this.loadDoctors(); }
}