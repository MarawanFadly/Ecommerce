import { Component, Inject } from '@angular/core';
import { ProductsService } from '../../core/service/products-service';
import { OnInit } from '@angular/core';
import { Card } from '../../shared/component/card/card';
import { signal, WritableSignal } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SearchPipe } from '../../shared/pipe/search/search-pipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [Card, FormsModule, SearchPipe, ReactiveFormsModule],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products implements OnInit {

  constructor(private _productsService: ProductsService) {}

  isLoading: boolean = false;
  inputSearchText: string='';
  //dataList property
  dataList: WritableSignal<any[]> = signal([]);

  getData() {
    this.isLoading = true;

    setTimeout(() => {
      this.isLoading = false;
    }, 3000);

    this._productsService.getAllProducts().subscribe({
      next: (res: any) => {
        console.log(res);
        this.dataList.set(res.data);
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
