import { Injectable } from '@angular/core';
import { BookingHistory } from '../models/booking-history.model';

@Injectable({
  providedIn: 'root'
})
export class BookingHistoryService {

  private bookings: BookingHistory[] = [
    {
      id: 1,
      bookingReference: 'HS-2026-001',
      hotelName: 'The Grand Palace',
      location: 'Jaipur, Rajasthan',
      roomName: 'Deluxe Room',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
      checkIn: '2026-12-15',
      checkOut: '2026-12-18',
      guests: 2,
      totalPrice: 12000,
      status: 'Upcoming'
    },
    {
      id: 2,
      bookingReference: 'HS-2026-002',
      hotelName: 'Ocean View Resort',
      location: 'Goa, India',
      roomName: 'Sea View Suite',
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d',
      checkIn: '2026-08-10',
      checkOut: '2026-08-13',
      guests: 2,
      totalPrice: 15000,
      status: 'Completed'
    },
    {
      id: 3,
      bookingReference: 'HS-2026-003',
      hotelName: 'Mountain Retreat',
      location: 'Manali, Himachal Pradesh',
      roomName: 'Premium Room',
      image: 'https://images.unsplash.com/photo-1518732714860-b62714ce0c59',
      checkIn: '2026-12-20',
      checkOut: '2026-12-22',
      guests: 3,
      totalPrice: 9000,
      status: 'Cancelled'
    }
  ];

  getBookings(): BookingHistory[] {
    return [...this.bookings];
  }

  cancelBooking(id: number): void {
    this.bookings = this.bookings.map(booking =>
      booking.id === id
        ? { ...booking, status: 'Cancelled' }
        : booking
    );
  }
}
