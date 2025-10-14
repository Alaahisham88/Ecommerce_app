import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule, ViewportScroller } from '@angular/common';
import { Category } from '../../models/category.interface';
import { Subcategory } from '../../../products/models/product';
import { CategoryService } from '../../services/category.service';
import { AllCategoriesComponent } from '../../components/all-categories/all-categories.component';
import { SubCategoriesComponent } from '../../components/sub-categories/sub-categories.component';

@Component({
  selector: 'app-categories',
  imports: [CommonModule, AllCategoriesComponent, SubCategoriesComponent],
  templateUrl: './categories.component.html',
})
export class CategoriesComponent {
  @ViewChild('subSection') subSection!: ElementRef;

  selectedCategoryId = '';
  selectedCategoryName = '';

  onCategorySelected(category: any) {
    this.selectedCategoryId = category._id;
    this.selectedCategoryName = category.name;

    queueMicrotask(() => {
      this.subSection?.nativeElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  }
  onSubReady() {
    requestAnimationFrame(() => {
      this.subSection?.nativeElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  }
}
