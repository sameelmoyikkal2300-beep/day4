import { Component } from '@angular/core';
import { Cards } from "../cards/cards";
import { products } from '../data';

@Component({
  selector: 'app-products',
  imports: [Cards],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  arun=products
}
