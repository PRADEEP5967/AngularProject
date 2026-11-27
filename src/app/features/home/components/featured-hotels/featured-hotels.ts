
import { Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';


@Component({
  imports: [DecimalPipe],
  selector: 'app-featured-hotels',
  standalone: true,
  templateUrl: './featured-hotels.html',
  styleUrl: './featured-hotels.scss'
})
export class FeaturedHotelsComponent {

  hotels = [
    {
      name: 'The Grand Palace',
      location: 'Jaipur, Rajasthan',
      price: 8500,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      tag: 'Luxury'
    },
    {
      name: 'Ocean Pearl Resort',
      location: 'Goa, India',
      price: 6500,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      tag: 'Popular'
    },
    {
      name: 'Mountain Escape',
      location: 'Manali, Himachal Pradesh',
      price: 5200,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800',
      tag: 'Nature'
    }
  ];
}
