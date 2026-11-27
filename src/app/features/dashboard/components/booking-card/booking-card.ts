import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardBooking } from '../../models/booking-dashboard.model';

@Component({
  selector: 'app-booking-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booking-card.html',
  styleUrl: './booking-card.scss'
})
export class BookingCard {

  @Input({ required: true }) booking!: DashboardBooking;

  @Output() cancelBooking = new EventEmitter<string>();

  onCancel(): void {
    this.cancelBooking.emit(this.booking.id);
  }
}

export { BookingCard as BookingCardComponent };
