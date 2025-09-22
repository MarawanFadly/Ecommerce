import { Component } from '@angular/core';
import { Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UpperCasePipe} from '@angular/common';

@Component({
  selector: 'app-brands-card',
  imports: [RouterLink, UpperCasePipe],
  templateUrl: './brands-card.html',
  styleUrls: ['./brands-card.scss']
})
export class BrandsCard {
@Input () brandsData:any;

}
