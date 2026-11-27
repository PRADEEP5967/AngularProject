export interface Booking {
  bookingId: string;
  hotelName: string;
  hotelLocation: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  pricePerNight: number;
  totalNights: number;
  totalPrice: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
}

export interface GuestDetails {
  fullName: string;
  email: string;
  phone: string;
}
