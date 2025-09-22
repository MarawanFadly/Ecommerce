import { Component } from '@angular/core';
import { MainSlider } from '../main-slider/main-slider';
import { Categories } from '../categories/categories';
import { Products } from '../products/products';
// Update the import to match the actual export from brands-card
import { RouterLink } from '@angular/router';

@Component({
  imports: [MainSlider, Categories, Products],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
