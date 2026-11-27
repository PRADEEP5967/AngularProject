import { Room } from './../hotels/models/room.model';
import { Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';

import { RoomCardComponent } from './components/room-card/room-card';

import { Router } from '@angular/router';
import { BookingService } from '../booking/services/booking.service';
import { Booking } from './../hotels/models/Booking.model';

@Component({
  selector: 'app-hotel-details',
  standalone: true,
  imports: [DecimalPipe, FormsModule, RoomCardComponent,RouterLink],
  templateUrl: './hotel-details.html',
  styleUrl: './hotel-details.scss'
})
export class HotelDetailsComponent {
  hotelId = 1;

  hotel = {
    id: 1,
    name: 'The Grand Haven Resort',
    location: 'Goa, India',
    rating: 4.8,
    reviews: 245,
    stars: 5,
    description:
      'Experience luxury and comfort at our beautiful resort. Enjoy excellent hospitality, spacious rooms, a swimming pool and stunning surroundings.',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1000'
    ],
    amenities: [
      'Free WiFi',
      'Swimming Pool',
      'Restaurant',
      'Free Parking',
      'Spa',
      'Air Conditioning',
      'Room Service',
      'Fitness Center'
    ]
  };

  rooms: Room[] = [
    {
      id: 1,
      name: 'Deluxe Room',
      description: 'A comfortable room with modern interiors.',
      price: 3500,
      capacity: 2,
      bedType: 'King Bed',
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=700',
      features: ['Free WiFi', 'Air Conditioning', 'City View']
    },
    {
      id: 2,
      name: 'Premium Room',
      description: 'A spacious room with a beautiful view.',
      price: 5500,
      capacity: 3,
      bedType: 'King Bed',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=700',
      features: ['Breakfast', 'Balcony', 'Free WiFi']
    },
    {
      id: 3,
      name: 'Luxury Suite',
      description: 'A premium suite for a relaxing stay.',
      price: 8500,
      capacity: 4,
      bedType: 'King Bed + Sofa',
      image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=700',
      features: ['Sea View', 'Living Area', 'Breakfast']
    }
  ];

  selectedImage = this.hotel.images[0];
  selectedRoom = this.rooms[0];

  checkIn = '';
  checkOut = '';
  guests = 1;
  roomsCount = 1;

  today = new Date().toISOString().split('T')[0];

  constructor(
  private route: ActivatedRoute,
  private router: Router,
  private bookingService: BookingService
) {
  this.hotelId = Number(this.route.snapshot.paramMap.get('id')) || 1;
}

 selectImage(image: string): void {
  this.selectedImage = image;
 }

 selectRoom(room: Room): void {
  this.selectedRoom = room;
 }

 get totalNights(): number {
  if (!this.checkIn || !this.checkOut) {
    return 0;
  }

  const checkIn = new Date(this.checkIn + 'T00:00:00');
  const checkOut = new Date(this.checkOut + 'T00:00:00');
  const millisecondsPerNight = 24 * 60 * 60 * 1000;
  return Math.max(0, Math.round((checkOut.getTime() - checkIn.getTime()) / millisecondsPerNight));
 }

 get selectedBookingPrice(): number {
  return this.selectedRoom.price * this.totalNights * this.roomsCount;
 }

 bookNow(): void {
  if (!this.checkIn || !this.checkOut || this.totalNights <= 0) {
    alert('Please select valid check-in and check-out dates.');
    return;
  }

  if (this.guests > this.selectedRoom.capacity * this.roomsCount) {
    alert('Selected room capacity is not sufficient for your guests.');
    return;
  }

  const booking: Booking = {
    bookingId: 'HS' + Date.now(),
    hotelName: this.hotel.name,
    hotelLocation: this.hotel.location,
    roomName: this.selectedRoom.name,
    checkIn: this.checkIn,
    checkOut: this.checkOut,
    guests: this.guests,
    rooms: this.roomsCount,
    pricePerNight: this.selectedRoom.price,
    totalNights: this.totalNights,
    totalPrice: this.selectedBookingPrice,
    guestName: '',
    guestEmail: '',
    guestPhone: ''
  };

  this.bookingService.setBooking(booking);

  this.router.navigate(['/booking']);
}
}

export { HotelDetailsComponent as HotelDetails };
