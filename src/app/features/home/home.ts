
import { Component } from '@angular/core';

import { Hero } from './components/hero/hero';
import {
  HotelSearchComponent,
  HotelSearchRequest

} from './components/hotel-search/hotel-search'

import { FeaturedHotelsComponent } from './components/featured-hotels/featured-hotels';
import { PopularDestinationsComponent } from './components/popular-destinations/popular-destinations';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    Hero,
    HotelSearchComponent,
    FeaturedHotelsComponent,
    PopularDestinationsComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent {

  searchMessage = '';

  onSearchHotels(search: HotelSearchRequest): void {
    this.searchMessage =
      `Searching hotels in ${search.destination} for ${search.guests} guests and ${search.rooms} rooms.`;

    console.log('Hotel Search:', search);
  }
}
