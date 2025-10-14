import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Category } from '../../models/category.interface';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-all-categories',
  imports: [],
  templateUrl: './all-categories.component.html',
  styleUrl: './all-categories.component.scss',
})
export class AllCategoriesComponent implements OnInit {
  categories: Category[] = [];
  @Output() categorySelected = new EventEmitter<any>();

  constructor(private categoryService: CategoryService) {}

  ngOnInit() {
    this.categoryService.getCategories().subscribe({
      next: (res) => {
        this.categories = res.data;
      },
      error: (err) => console.error(err),
    });
  }

  selectCategory(category: Category) {
    this.categorySelected.emit(category);
  }
}
