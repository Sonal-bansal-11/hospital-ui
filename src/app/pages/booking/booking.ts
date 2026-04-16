import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DoctorService } from '../../services/doctor';
import { AppointmentService } from '../../services/appointment';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './booking.html',
  styleUrls: ['./booking.css']
})
export class BookingComponent implements OnInit {
  doctorId!: number;
  slots: any[] = [];
  selectedSlotId: number | null = null;
  selectedMode: string = 'ONLINE';
  isLoading = true;
  isSubmitting = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private doctorService: DoctorService,
    private appointmentService: AppointmentService
  ) {}

  ngOnInit(): void {
    this.doctorId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.doctorId) {
      this.loadSlots();
    }
  }

  loadSlots() {
    this.isLoading = true;
    this.doctorService.getDoctorSlots(this.doctorId).subscribe({
      next: (data) => {
        this.slots = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching slots', err);
        this.isLoading = false;
      }
    });
  }

  confirmBooking() {
    if (!this.selectedSlotId) {
      alert('Please select a time slot.');
      return;
    }

    const payload = {
      doctorId: this.doctorId,
      slotId: this.selectedSlotId,
      mode: this.selectedMode
    };

    this.isSubmitting = true;
    this.appointmentService.bookAppointment(payload).subscribe({
      next: (res) => {
        alert('Appointment Booked Successfully!');
        console.log('Booking details logged to console per requirement:', res);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        alert('Booking failed: ' + (err.error.message || 'Check doctor availability.'));
        this.isSubmitting = false;
      }
    });
  }
}