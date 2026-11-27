
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Hotel } from './models/hotel.model';
import {
  HotelFiltersComponent,
  HotelFilter
} from './components/hotel-filters/hotel-filters';

import { HotelCardComponent } from './components/hotel-card/hotel-card';

@Component({
  selector: 'app-hotels',
  standalone: true,
  imports: [
    FormsModule,
    HotelFiltersComponent,
    HotelCardComponent
  ],
  templateUrl: './hotels.html',
  styleUrl: './hotels.scss'
})
export class HotelsComponent {

  searchText = '';
  sortBy = 'recommended';

  currentFilters: HotelFilter = {
    maxPrice: 15000,
    minRating: 0,
    amenities: []
  };

  hotels: Hotel[] = [
    {
      id: 1,
      name: 'The Grand Palace',
      location: 'Jaipur, Rajasthan',
      price: 8500,
      rating: 4.9,
      stars: 5,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      amenities: ['Free WiFi', 'Swimming Pool', 'Spa'],
      description: 'Experience premium comfort and royal hospitality.'
    },
    {
      id: 2,
      name: 'Ocean Pearl Resort',
      location: 'Goa, India',
      price: 6500,
      rating: 4.8,
      stars: 5,
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      amenities: ['Free WiFi', 'Swimming Pool', 'Restaurant'],
      description: 'Relax in a beautiful resort near the beach.'
    },
    {
      id: 3,
      name: 'Mountain Escape',
      location: 'Manali, Himachal Pradesh',
      price: 5200,
      rating: 4.7,
      stars: 4,
      image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800',
      amenities: ['Free WiFi', 'Parking', 'Restaurant'],
      description: 'Enjoy peaceful mountain views and fresh air.'
    },
    {
      id: 4,
      name: 'Kerala Backwater Retreat',
      location: 'Alleppey, Kerala',
      price: 11000,
      rating: 4.6,
      stars: 5,
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800',
      amenities: ['Free WiFi', 'Restaurant', 'Spa'],
      description: 'Enjoy a relaxing stay surrounded by beautiful backwaters.'
    },
    {
      id: 5,
      name: 'City Comfort Hotel',
      location: 'Delhi, India',
      price: 3500,
      rating: 4.2,
      stars: 3,
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
      amenities: ['Free WiFi', 'Parking', 'Air Conditioning'],
      description: 'A comfortable city stay with modern facilities.'
    }
  ];

  get filteredHotels(): Hotel[] {
    let result = this.hotels.filter(hotel => {

      const matchesSearch =
        hotel.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        hotel.location.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesPrice = hotel.price <= this.currentFilters.maxPrice;

      const matchesRating = hotel.rating >= this.currentFilters.minRating;

      const matchesAmenities = this.currentFilters.amenities.every(
        amenity => hotel.amenities.includes(amenity)
      );

      return matchesSearch && matchesPrice && matchesRating && matchesAmenities;
    });

    switch (this.sortBy) {
      case 'price-low':
        result = [...result].sort((a, b) => a.price - b.price);
        break;

      case 'price-high':
        result = [...result].sort((a, b) => b.price - a.price);
        break;

      case 'rating':
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }

  onFiltersChange(filters: HotelFilter): void {
    this.currentFilters = filters;
  }
}

export { HotelsComponent as Hotels };
