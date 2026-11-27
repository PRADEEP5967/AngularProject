import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PopularDestinationsComponent } from './popular-destinations';

describe('PopularDestinationsComponent', () => {
  let component: PopularDestinationsComponent;
  let fixture: ComponentFixture<PopularDestinationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopularDestinationsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PopularDestinationsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
