import { Injectable } from '@angular/core';
import { Booking } from '../../hotels/models/Booking.model';




@Injectable({
  providedIn: 'root'
})
export class BookingService {

  private booking: Booking | null = null;

  setBooking(booking: Booking): void {
    this.booking = booking;
  }

  getBooking(): Booking | null {
    return this.booking;
  }

  clearBooking(): void {
    this.booking = null;
  }
}
