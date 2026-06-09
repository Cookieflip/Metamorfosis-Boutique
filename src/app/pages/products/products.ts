import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PRODUCTS } from '../../data/product.data';
import { Product } from '../../models/product.model';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, Header, Footer, RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  constructor(private router: Router) {}

  goToProduct(id: number): void {
    this.router.navigate(['/productos', id]);
  }

  products: Product[] = PRODUCTS;

  categories: string[] = [
    'Todos',
    ...new Set(PRODUCTS.map(product => product.category))
  ];

  selectedCategory: string = 'Todos';

  get filteredProducts(): Product[] {

    if (this.selectedCategory === 'Todos') {
      return this.products;
    }

    return this.products.filter(
      product => product.category === this.selectedCategory
    );
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
  }
  
}
