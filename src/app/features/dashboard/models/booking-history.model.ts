export type BookingStatus =
  | 'Upcoming'
  | 'Completed'
  | 'Cancelled';

export interface BookingHistory {
  id: number;
  bookingReference: string;
  hotelName: string;
  location: string;
  roomName: string;
  image: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: BookingStatus;
}
