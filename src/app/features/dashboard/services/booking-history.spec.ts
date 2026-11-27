import { TestBed } from '@angular/core/testing';
import { BookingHistory } from './booking-history';

describe('BookingHistory', () => {
  let service: BookingHistory;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BookingHistory);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
