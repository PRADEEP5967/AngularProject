
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface HotelSearchRequest {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
}

@Component({
  selector: 'app-hotel-search',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './hotel-search.html',
  styleUrl: './hotel-search.scss'
})
export class HotelSearchComponent {

  @Output() searchHotels = new EventEmitter<HotelSearchRequest>();

  destination = '';
  checkIn = '';
  checkOut = '';
  guests = 2;
  rooms = 1;

  today = new Date().toISOString().split('T')[0];

  onSearch(): void {
    if (!this.destination.trim() || !this.checkIn || !this.checkOut) {
      alert('Please fill in destination and travel dates.');
      return;
    }

    if (this.checkOut <= this.checkIn) {
      alert('Check-out must be after check-in.');
      return;
    }

    this.searchHotels.emit({
      destination: this.destination.trim(),
      checkIn: this.checkIn,
      checkOut: this.checkOut,
      guests: this.guests,
      rooms: this.rooms
    });
  }
}
