import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AllBrandsComponent } from '../../components/all-brands/all-brands.component';
import { BrandProductsComponent } from '../../components/brand-products/brand-products.component';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [CommonModule, AllBrandsComponent, BrandProductsComponent],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss',
})
export class BrandsComponent {
  @ViewChild('brandSection') brandSection!: ElementRef;

  selectedBrandId = '';
  selectedBrandName = '';

  onBrandSelected(brand: any) {
    this.selectedBrandId = brand._id;
    this.selectedBrandName = brand.name;
  }

  onReady() {
    requestAnimationFrame(() => {
      this.brandSection?.nativeElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  }
}
