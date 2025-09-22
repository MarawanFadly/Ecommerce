import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrandsCard } from './brands-card';

describe('BrandsCard', () => {
  let component: BrandsCard;
  let fixture: ComponentFixture<BrandsCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrandsCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BrandsCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
