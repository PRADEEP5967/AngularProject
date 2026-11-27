import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HotelCard } from './hotel-card';

describe('HotelCard', () => {
  let component: HotelCard;
  let fixture: ComponentFixture<HotelCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HotelCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HotelCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('hotel', {
      id: 1,
      name: 'Test Hotel',
      location: 'Test Location',
      price: 1000,
      rating: 4.5,
      stars: 4,
      image: 'test.jpg',
      amenities: ['Free WiFi'],
      description: 'Test description',
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
