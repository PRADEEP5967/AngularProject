import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingCard } from '../booking-card/booking-card';
import { DashboardBooking } from '../../models/booking-dashboard.model';

@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [CommonModule, BookingCard],
  templateUrl: './booking-list.html',
  styleUrl: './booking-list.scss'
})
export class BookingList {

  @Input() bookings: DashboardBooking[] = [];

  @Output() cancelBooking = new EventEmitter<string>();

  onCancel(id: string): void {
    this.cancelBooking.emit(id);
  }
}

export { BookingList as BookingListComponent };