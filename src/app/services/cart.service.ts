import {
  Injectable,
  inject,
  PLATFORM_ID
} from '@angular/core';

import {
  isPlatformBrowser
} from '@angular/common';

import {
  BehaviorSubject
} from 'rxjs';

import {
  Product
} from '../models/product.model';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private platformId =
    inject(PLATFORM_ID);

  private items: CartItem[] = [];

  private cartSubject =
    new BehaviorSubject<CartItem[]>([]);

  cart$ =
    this.cartSubject.asObservable();

  constructor() {

    if (
      isPlatformBrowser(
        this.platformId
      )
    ) {

      const savedCart =
        localStorage.getItem(
          'cart'
        );

      if (savedCart) {

        this.items =
          JSON.parse(savedCart);

        this.cartSubject.next(
          this.items
        );

      }

    }

  }

  addProduct(
    product: Product,
    quantity = 1
  ): void {

    const existing =
      this.items.find(
        item =>
          item.product.id ===
          product.id
      );

    if (existing) {

      existing.quantity +=
        quantity;

    } else {

      this.items.push({
        product,
        quantity
      });

    }

    this.saveCart();

  }

  removeProduct(
    productId: number
  ): void {

    this.items =
      this.items.filter(
        item =>
          item.product.id !==
          productId
      );

    this.saveCart();

  }

  updateQuantity(
    productId: number,
    quantity: number
  ): void {

    const item =
      this.items.find(
        item =>
          item.product.id ===
          productId
      );

    if (!item) return;

    if (quantity <= 0) {

      this.removeProduct(
        productId
      );

      return;

    }

    item.quantity =
      quantity;

    this.saveCart();

  }

  getItems(): CartItem[] {

    return this.items;

  }

  getTotal(): number {

    return this.items.reduce(

      (
        total,
        item
      ) =>

        total +

        (
          item.product.price *
          item.quantity
        ),

      0

    );

  }

  getCount(): number {

    return this.items.reduce(

      (
        total,
        item
      ) =>

        total +
        item.quantity,

      0

    );

  }

  clearCart(): void {

    this.items = [];

    this.saveCart();

  }

  private saveCart(): void {

    if (
      isPlatformBrowser(
        this.platformId
      )
    ) {

      localStorage.setItem(

        'cart',

        JSON.stringify(
          this.items
        )

      );

    }

    this.cartSubject.next(
      this.items
    );

  }

}