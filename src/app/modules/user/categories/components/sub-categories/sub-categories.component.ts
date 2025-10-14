import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { Subcategory } from '../../../products/models/product';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/category.interface';

@Component({
  selector: 'app-sub-categories',
  imports: [],
  templateUrl: './sub-categories.component.html',
  styleUrl: './sub-categories.component.scss',
})
export class SubCategoriesComponent implements OnInit {
  @Input() categoryId!: string;
  @Input() categoryName!: string;
  @Output() ready = new EventEmitter<void>();
  subcategories: Subcategory[] = [];
  allSubcategories: Subcategory[] = [];
  loading = true;

  constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.loadAllSubcategories();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['categoryId'] && this.allSubcategories.length > 0) {
      this.filterSubcategories();
    }
  }

  loadAllSubcategories() {
    this.categoryService.getSubCategories().subscribe({
      next: (res) => {
        this.allSubcategories = res.data;
        this.loading = false;
        this.filterSubcategories();
      },
      error: () => (this.loading = false),
    });
  }

  filterSubcategories() {
    if (this.categoryId) {
      this.subcategories = this.allSubcategories.filter(
        (sub) => sub.category === this.categoryId
      );
    } else {
      this.subcategories = [];
    }
    // ✅ أول ما الفلترة تخلص بنبعث إشارة للأب إن كل شيء جاهز
    queueMicrotask(() => this.ready.emit());
  }
}
