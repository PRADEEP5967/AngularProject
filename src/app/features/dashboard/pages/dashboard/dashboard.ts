import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookingList } from '../../components/booking-list/booking-list';
import { DashboardBooking } from '../../models/booking-dashboard.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, BookingList],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {

  activeTab: 'All' | 'Upcoming' | 'Completed' | 'Cancelled' = 'All';

  bookings: DashboardBooking[] = [
    {
      id: 'BK-1001',
      hotelName: 'The Royal Orchid',
      location: 'Jaipur, India',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
      checkIn: '2026-12-15',
      checkOut: '2026-12-18',
      guests: 2,
      roomType: 'Deluxe Room',
      price: 12500,
      status: 'Upcoming'
    },
    {
      id: 'BK-1002',
      hotelName: 'Ocean Pearl Resort',
      location: 'Goa, India',
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d',
      checkIn: '2026-10-10',
      checkOut: '2026-10-13',
      guests: 3,
      roomType: 'Sea View Suite',
      price: 18000,
      status: 'Completed'
    },
    {
      id: 'BK-1003',
      hotelName: 'Mountain View Retreat',
      location: 'Manali, India',
      image: 'https://images.unsplash.com/photo-1518732714860-5b4e4b7c2e7b',
      checkIn: '2026-11-20',
      checkOut: '2026-11-23',
      guests: 2,
      roomType: 'Premium Cottage',
      price: 9500,
      status: 'Cancelled'
    }
  ];

  get filteredBookings(): DashboardBooking[] {
    if (this.activeTab === 'All') {
      return this.bookings;
    }

    return this.bookings.filter(
      booking => booking.status === this.activeTab
    );
  }

  get upcomingCount(): number {
    return this.bookings.filter(b => b.status === 'Upcoming').length;
  }

  get completedCount(): number {
    return this.bookings.filter(b => b.status === 'Completed').length;
  }

  get cancelledCount(): number {
    return this.bookings.filter(b => b.status === 'Cancelled').length;
  }

  selectTab(tab: 'All' | 'Upcoming' | 'Completed' | 'Cancelled'): void {
    this.activeTab = tab;
  }

  cancelBooking(id: string): void {
    const booking = this.bookings.find(b => b.id === id);

    if (!booking || booking.status !== 'Upcoming') {
      return;
    }

    const confirmed = window.confirm(
      'Are you sure you want to cancel this booking?'
    );

    if (!confirmed) {
      return;
    }

    booking.status = 'Cancelled';
    this.activeTab = 'All';
  }
}
