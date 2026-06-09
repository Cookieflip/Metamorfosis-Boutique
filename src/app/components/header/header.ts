import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  cartCount = 0;
   constructor(private router: Router, private cartService: CartService) {
    this.cartService.cart$
    .subscribe(() => {

      this.cartCount =
        this.cartService.getCount();

    });
   }

   goCart(): void {

      this.router.navigate([
        'carrito'
      ]);

    }

  scrollTo(sectionId: string): void {

    // Si NO estamos en home, primero navegamos
    if (window.location.pathname !== '/') {

      this.router.navigate(['/']).then(() => {

        setTimeout(() => {
          this.doScroll(sectionId);
        }, 100);

      });

      return;
    }

    this.doScroll(sectionId);
  }

  private doScroll(sectionId: string): void {

    const element = document.getElementById(sectionId);

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }

  }

  goHome(): void {
    this.router.navigate(['/']);
  }
}
