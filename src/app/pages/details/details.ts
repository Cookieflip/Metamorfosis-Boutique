import { Component } from '@angular/core';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { SERVICES_DETAIL } from '../../data/detail.data';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-details',
  imports: [Header, Footer, RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
   services = SERVICES_DETAIL;  
}
