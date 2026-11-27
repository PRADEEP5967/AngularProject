import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth/servicess/auth.service';
import { BookingHistoryService } from './servicesss/booking-history.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent {

  user: any;
  bookings: any[] = [];


  constructor(
    private authService: AuthService,
    private bookingService: BookingHistoryService
  ) {
    this.user = this.authService.currentUser;
    this.bookings = this.bookingService.getBookings();
  }

  get upcomingCount(): number {
    return this.bookings.filter(b => b.status === 'Upcoming').length;
  }

  get completedCount(): number {
    return this.bookings.filter(b => b.status === 'Completed').length;
  }
  //this.profileForm.markAsPristine();
}

export { DashboardComponent as Dashboard };
