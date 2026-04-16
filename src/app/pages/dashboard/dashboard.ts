import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  stats: any[] = [];
  recentAppointments: any[] = [];
  isLoading = true;
  isAdmin = false;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    // Check role from LocalStorage
    this.isAdmin = localStorage.getItem('role') === 'Admin';
    
    if (this.isAdmin) {
      this.loadDashboardData();
    } else {
      this.isLoading = false; // Patients/Doctors will see a different view
    }
  }

  loadDashboardData() {
    this.isLoading = true;
    
    // Fetch Stats
    this.adminService.getDashboardStats().subscribe({
      next: (data) => {
        this.stats = [
          { title: 'Total Patients', value: data.totalPatients, icon: '🧑‍🤝‍🧑' },
          { title: 'Active Doctors', value: data.activeDoctors, icon: '👨‍⚕️' },
          { title: 'Today\'s Appointments', value: data.todaysAppointments, icon: '📅' },
          { title: 'Total Revenue', value: `₹${data.totalRevenue}`, icon: '💰' }
        ];
      },
      error: (err) => console.error('Failed to load stats', err)
    });

    // Fetch Recent Appointments
    this.adminService.getRecentAppointments().subscribe({
      next: (data) => {
        this.recentAppointments = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load recent appointments', err);
        this.isLoading = false;
      }
    });
  }

  getStatusClass(status: string): string {
    switch(status) {
      case 'CONFIRMED': return 'status-confirmed';
      case 'COMPLETED': return 'status-completed';
      case 'CANCELLED': return 'status-cancelled';
      case 'NO_SHOW': return 'status-noshow';
      default: return '';
    }
  }
}