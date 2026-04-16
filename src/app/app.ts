import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  showSidebar = true;

  menuItems = [
    { path: '/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/patients', icon: '🧑', label: 'Patients' },
    { path: '/doctors', icon: '👨‍⚕️', label: 'Doctors' },
    { path: '/appointments', icon: '📅', label: 'Appointments' }
  ];

  constructor(private router: Router) {
    // Listen to route changes to hide/show sidebar
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      // Hide sidebar if we are on the 'auth' page
      this.showSidebar = !event.url.includes('/auth');
    });
  }
}