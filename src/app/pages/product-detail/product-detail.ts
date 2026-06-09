import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PRODUCTS } from '../../data/product.data';
import { Product } from '../../models/product.model';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    Header,
    Footer,
    RouterLink,
  ],
  templateUrl: './product-detail.html',
  styleUrls: ['./product-detail.css']
})
export class ProductDetail
implements OnInit {

      // quantity = 1;
      // customerName = '';
      // phone = '';
      // address = '';
      // reference = '';

      // buyByWhatsApp(): void {

      //     if (!this.product) return;

      //     const total =
      //       this.product.price * this.quantity;

      //     const orderNumber =
      //       'META-' + Date.now();

      //     const message = `
      //   Hola ${this.customerName},

      //   Tu pedido ha sido recibido y está siendo revisado.

      //   Número de pedido: ${orderNumber}

      //   - ${this.quantity} x ${this.product.name}
      //   ($${total.toFixed(2)})

      //   Subtotal: $${total.toFixed(2)}
      //   Envío: Por confirmar
      //   Total: $${total.toFixed(2)}

      //   Número de contacto:
      //   ${this.phone}

      //   Dirección:
      //   ${this.address}

      //   Referencia:
      //   ${this.reference}

      //   Gracias por comprar en Metamorfosis Boutique 🌿
      //   `;

      //     const encodedMessage =
      //       encodeURIComponent(message);

      //     const whatsappNumber =
      //       '522281234567'; // reemplazar por el número real

      //     window.open(
      //       `https://wa.me/${whatsappNumber}?text=${encodedMessage}`,
      //       '_blank'
      //     );

      // }




  product?: Product;
  quantity = 1;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cartService: CartService
  ) {}

  addToCart(): void {

    if (!this.product) return;

    this.cartService.addProduct(
      this.product,
      this.quantity
    );

    alert(
      `${this.product.name}
      agregado al carrito`
    );

  }

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.product = PRODUCTS.find(
      product => product.id === id
    );

    if (!this.product) {
      this.router.navigate(['/productos']);
    }

  }

}


