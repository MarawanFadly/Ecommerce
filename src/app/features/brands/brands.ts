import { Component, Inject } from '@angular/core';
import { ProductsService } from '../../core/service/products-service';
import { OnInit } from '@angular/core';
import { signal, WritableSignal } from '@angular/core';
import { Card } from '../../shared/component/card/card';
import { BrandsCard } from '../../shared/component/brands-card/brands-card';

@Component({
  selector: 'app-brands',
  imports: [ BrandsCard],
  templateUrl: './brands.html',
  styleUrl: './brands.scss',
})
export class Brands implements OnInit {
  constructor(private _productsService: ProductsService) {}

  isLoading: boolean = false;

  //dataList property
  BrandsdataList: WritableSignal<any[]> = signal([]);

  getData() {
    this.isLoading = true;

    setTimeout(() => {
      this.isLoading = false;
    }, 3000);

    this._productsService.getAllBrands().subscribe({
      next: (res: any) => {
        console.log(res);
        this.BrandsdataList.set(res.data);
      },
      error: (err: any) => {
        console.log(err);
      },
    });
  }

  ngOnInit(): void {
    this.getData();
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
  }
}
