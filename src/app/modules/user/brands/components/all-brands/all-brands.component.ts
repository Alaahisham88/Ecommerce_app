import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BrandsService } from '../../services/brands.service';

@Component({
  selector: 'app-all-brands',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './all-brands.component.html',
  styleUrl: './all-brands.component.scss',
})
export class AllBrandsComponent {
  brands: any[] = [];
  filteredBrands: any[] = [];
  loading = true;
  searchTerm = '';

  @Output() brandSelected = new EventEmitter<any>();

  constructor(private brandService: BrandsService) {}

  ngOnInit() {
    this.brandService.getAllBrands().subscribe({
      next: (res) => {
        this.brands = res.data;
        this.filteredBrands = [...this.brands];
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  onSearch() {
    const term = this.searchTerm.trim().toLowerCase();
    if (term === '') {
      this.filteredBrands = [...this.brands];
    } else {
      this.filteredBrands = this.brands.filter((b) =>
        b.name.toLowerCase().includes(term)
      );
    }
  }

  selectBrand(brand: any) {
    this.brandSelected.emit(brand);
  }
}
