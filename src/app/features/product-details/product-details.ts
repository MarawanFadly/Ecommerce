import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../core/service/products-service';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { CurrencyPipe } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../core/service/cart/cart-service';

@Component({
  selector: 'app-product-details',
  imports: [CarouselModule, CurrencyPipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.scss',
})
export class ProductDetails {
  private cart = inject(CartService);
  private toastr = inject(ToastrService);
  private productService = inject(ProductsService);
  private activated = inject(ActivatedRoute);
  dataDetails: any = [];
  Id!: string | null;

  getProductId() {
    return this.activated.paramMap.subscribe({
      next: (paramUrl) => {
        this.Id = paramUrl.get('id');
        console.log(this.Id);
      },
    });
  }

  getData() {
    this.productService.getProductDetails(this.Id).subscribe({
      next: (res) => {
        this.dataDetails = res.data;
        console.log(this.dataDetails);

        // this.dataList=res;
      },
    });
  }

  ngOnInit(): void {
    this.getProductId();
    this.getData();
  }

  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: false,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1,
      },
      400: {
        items: 2,
      },
      740: {
        items: 3,
      },
      940: {
        items: 3,
      },
    },
    nav: true,
  };

  addProduct(id: string) {
    this.cart.AddProductToCart(id).subscribe({
      next: (res) => {
        console.log(res);
        this.cart.cartNumber.next(res.numOfCartItems);
        this.toastr.success(res.message, 'Product added to cart');
      },
      error: (err) => {
        console.log(err);
        this.toastr.error(err.error.message, 'Product not added to cart');
      },
    });
  }
}
