import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';

import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [
    Header,
    Footer,
    FormsModule
  ],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css'
})
export class CartPage {

  customerName = '';
  phone = '';
  address = '';
  reference = '';
  paymentMethod = 'Efectivo';

  constructor(
    public cartService: CartService
  ) {}


  sendToWhatsApp(): void {

    const orderNumber =
      'META-' + Date.now();

    let productsText = '';

    this.cartService
      .getItems()
      .forEach(item => {

        const subtotal =
          item.product.price *
          item.quantity;

        productsText += `
  - ${item.quantity} x ${item.product.name}
  ($${subtotal.toFixed(2)})

  `;

      });

    const total =
      this.cartService.getTotal();

    const message = `

  Hola ${this.customerName}, tu pedido ha sido recibido y está siendo revisado.

  Número de pedido: ${orderNumber}

  ${productsText}

  SubTotal: $${total.toFixed(2)}
  Envío: Por confirmar
  Total: $${total.toFixed(2)}

  Pagaré con: ${this.paymentMethod}

  Número de contacto:
  ${this.phone}

  Domicilio para la entrega:
  ${this.address}

  Referencia:
  ${this.reference}

  ${this.customerName}, tu pedido se está preparando con amor. 🌿🦋

  Muchas gracias por comprar en Metamorfosis Boutique.
  `;

    const whatsappNumber =
      '2291622515'; // CAMBIAR

    const url =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(
      url,
      '_blank'
    );

  }

}
