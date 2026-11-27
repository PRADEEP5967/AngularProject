import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe, DatePipe } from '@angular/common';
import { Router } from '@angular/router';

import { BookingService } from './services/booking.service';
import { Booking, GuestDetails } from '../hotels/models/Booking.model';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [FormsModule, DecimalPipe, DatePipe],
  templateUrl: './booking.html',
  styleUrl: './booking.scss'
})
export class BookingComponent implements OnInit {

  booking: Booking | null = null;

  guest: GuestDetails = {
    fullName: '',
    email: '',
    phone: ''
  };

  constructor(
    private bookingService: BookingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.booking = this.bookingService.getBooking();

    if (!this.booking) {
      this.router.navigate(['/hotels']);
    }
  }

  confirmBooking(): void {
    if (!this.booking) return;

    const confirmedBooking: Booking = {
      ...this.booking,
      guestName: this.guest.fullName.trim(),
      guestEmail: this.guest.email.trim(),
      guestPhone: this.guest.phone.trim()
    };

    this.bookingService.setBooking(confirmedBooking);

    this.router.navigate(['/booking/success']);
  }
}

export { BookingComponent as Booking };
