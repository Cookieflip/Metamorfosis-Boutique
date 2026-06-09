import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { Details } from './pages/details/details';
import {AboutUs} from './pages/about-us/about-us';
import { ProductDetail } from './pages/product-detail/product-detail';
import { CartPage } from './pages/cart-page/cart-page';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'productos',
    component: Products
  },
  {
    path: 'servicios',
    component: Details
  },
  {
    path: 'acerca-de-nosotros',
    component: AboutUs
  },
  {
    path: 'productos/:id',
    component: ProductDetail
  },
  {
    path: 'carrito',
    component: CartPage
  },
  {
    path: '**',
    redirectTo: ''
  },
  
];
