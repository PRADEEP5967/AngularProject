import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BookingSuccess } from './booking-success';

describe('BookingSuccess', () => {
  let component: BookingSuccess;
  let fixture: ComponentFixture<BookingSuccess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingSuccess],
      providers: [provideRouter([{ path: 'hotels', component: BookingSuccess }])],
    }).compileComponents();

    fixture = TestBed.createComponent(BookingSuccess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
