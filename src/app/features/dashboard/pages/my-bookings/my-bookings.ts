import { Component } from '@angular/core';
import { DecimalPipe, DatePipe } from '@angular/common';
import { BookingHistoryService } from '../../servicesss/booking-history.service';
import { BookingHistory, BookingStatus } from '../../models/booking-history.model';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [DecimalPipe, DatePipe],
  templateUrl: './my-bookings.html',
  styleUrl: './my-bookings.scss'
})
export class MyBookingsComponent {

  bookings: BookingHistory[] = [];
  selectedFilter: 'All' | BookingStatus = 'All';

  constructor(private bookingService: BookingHistoryService) {
    this.loadBookings();
  }

  loadBookings(): void {
    this.bookings = this.bookingService.getBookings();
  }

  get filteredBookings(): BookingHistory[] {
    if (this.selectedFilter === 'All') {
      return this.bookings;
    }

    return this.bookings.filter(
      booking => booking.status === this.selectedFilter
    );
  }

  setFilter(filter: 'All' | BookingStatus): void {
    this.selectedFilter = filter;
  }

  cancelBooking(id: number): void {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this booking?'
    );

    if (!confirmed) return;

    this.bookingService.cancelBooking(id);
    this.loadBookings();
  }
}

export { MyBookingsComponent as MyBookings };
