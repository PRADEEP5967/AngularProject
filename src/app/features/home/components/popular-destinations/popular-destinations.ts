
import { Component } from '@angular/core';

@Component({
  selector: 'app-popular-destinations',
  standalone: true,
  templateUrl: './popular-destinations.html',
  styleUrl: './popular-destinations.scss'
})
export class PopularDestinationsComponent {

  destinations = [
    {
      name: 'Goa',
      country: 'India',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800'
    },
    {
      name: 'Manali',
      country: 'Himachal Pradesh',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800'
    },
    {
      name: 'Jaipur',
      country: 'Rajasthan',
      image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=800'
    },
    {
      name: 'Kerala',
      country: 'India',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800'
    }
  ];
}
