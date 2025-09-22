import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CartLoader } from './cart-loader';

describe('CartLoader', () => {
  let component: CartLoader;
  let fixture: ComponentFixture<CartLoader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartLoader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CartLoader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
