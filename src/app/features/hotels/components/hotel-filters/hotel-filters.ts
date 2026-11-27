
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
export interface HotelFilter {
  maxPrice: number;
  minRating: number;
  amenities: string[];
}

@Component({
  selector: 'app-hotel-filters',
  standalone: true,
  imports: [FormsModule, DecimalPipe],
  templateUrl: './hotel-filters.html',
  styleUrl: './hotel-filters.scss'
})
export class HotelFiltersComponent {

  @Output() filtersChange = new EventEmitter<HotelFilter>();

  maxPrice = 15000;
  minRating = 0;
  selectedAmenities: string[] = [];

  amenitiesList = [
    'Free WiFi',
    'Swimming Pool',
    'Restaurant',
    'Parking',
    'Spa',
    'Air Conditioning'
  ];

  updateAmenity(amenity: string, checked: boolean): void {
    if (checked && !this.selectedAmenities.includes(amenity)) {
      this.selectedAmenities.push(amenity);
    } else if (!checked) {
      this.selectedAmenities =
        this.selectedAmenities.filter(item => item !== amenity);
    }

    this.applyFilters();
  }

  applyFilters(): void {
    this.filtersChange.emit({
      maxPrice: this.maxPrice,
      minRating: this.minRating,
      amenities: [...this.selectedAmenities]
    });
  }

  resetFilters(): void {
    this.maxPrice = 15000;
    this.minRating = 0;
    this.selectedAmenities = [];
    this.applyFilters();
  }
}

export { HotelFiltersComponent as HotelFilters };
