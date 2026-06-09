import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SERVICES } from '../../data/service.data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

  services = SERVICES;

  constructor(private router: Router) {}

  goToAboutUs(): void {
    this.router.navigate(['acerca-de-nosotros']);
  }
}
