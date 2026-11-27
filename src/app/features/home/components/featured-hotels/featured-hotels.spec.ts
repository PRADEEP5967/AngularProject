import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeaturedHotelsComponent } from './featured-hotels';

describe('FeaturedHotelsComponent', () => {
  let component: FeaturedHotelsComponent;
  let fixture: ComponentFixture<FeaturedHotelsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturedHotelsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FeaturedHotelsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
