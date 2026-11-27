import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Hotels } from './hotels';

describe('Hotels', () => {
  let component: Hotels;
  let fixture: ComponentFixture<Hotels>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hotels],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Hotels);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
