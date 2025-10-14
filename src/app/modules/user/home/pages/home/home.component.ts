import { Component } from '@angular/core';
import { ProductsComponent } from '../../../products/pages/products/products.component';
import { CategorySliderComponent } from '../../components/category-slider/category-slider.component';
import { MainSliderComponent } from '../../components/main-slider/main-slider.component';

@Component({
  selector: 'app-home',
  imports: [MainSliderComponent, CategorySliderComponent, ProductsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {}
