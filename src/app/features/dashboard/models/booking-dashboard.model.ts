export type BookingStatus =
  | 'Upcoming'
  | 'Completed'
  | 'Cancelled';

export interface DashboardBooking {
  id: string;
  hotelName: string;
  location: string;
  image: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType: string;
  price: number;
  status: BookingStatus;
}
