import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RoomCard } from './room-card';

describe('RoomCard', () => {
  let component: RoomCard;
  let fixture: ComponentFixture<RoomCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoomCard],
    }).compileComponents();

    fixture = TestBed.createComponent(RoomCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('room', {
      id: 1,
      name: 'Test Room',
      description: 'Test description',
      price: 1000,
      capacity: 2,
      bedType: 'King Bed',
      image: 'test.jpg',
      features: ['Free WiFi'],
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
