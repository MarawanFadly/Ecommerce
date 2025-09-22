import { Component, WritableSignal, signal } from '@angular/core';
import { inject } from '@angular/core';
import { CategoriesService } from '../../core/service/categories/categories-service';
import { OnInit } from '@angular/core';
import { MainSlider } from '../main-slider/main-slider';
import { CategorySlider } from '../category-slider/category-slider';
@Component({
  selector: 'app-categories',
  imports: [CategorySlider],
  templateUrl: './categories.html',
  styleUrl: './categories.scss',
})
export class Categories implements OnInit {
  private category = inject(CategoriesService);

  dataList: WritableSignal<any[]> = signal([]);

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.getAllCategories();
  }

  getAllCategories() {
    this.category.getAllCategories().subscribe({
      next: (res) => {
        this.dataList.set(res.data);
        console.log(res.data);
      },

      error: (err) => {
        console.log(err);
      },
    });
  }
}
