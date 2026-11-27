import { Component, OnInit } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { Router } from '@angular/router';

import { BookingService } from '../../services/booking.service';
import { Booking } from '../../../hotels/models/Booking.model';

@Component({
  selector: 'app-booking-success',
  standalone: true,
  imports: [DatePipe, DecimalPipe],
  templateUrl: './booking-success.html',
  styleUrl: './booking-success.scss'
})
export class BookingSuccessComponent implements OnInit {

  booking: Booking | null = null;

  constructor(
    private bookingService: BookingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.booking = this.bookingService.getBooking();

    if (!this.booking || !this.booking.guestName) {
      this.router.navigate(['/hotels']);
    }
  }

  finishBooking(): void {
    this.bookingService.clearBooking();
    this.router.navigate(['/']);
  }
}

export { BookingSuccessComponent as BookingSuccess };