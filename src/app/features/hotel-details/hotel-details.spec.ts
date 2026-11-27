import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HotelDetails } from './hotel-details';

describe('HotelDetails', () => {
  let component: HotelDetails;
  let fixture: ComponentFixture<HotelDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HotelDetails],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HotelDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
