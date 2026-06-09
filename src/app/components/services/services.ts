import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SERVICES } from '../../data/service.data';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {

  services = SERVICES;

  constructor(private router: Router) {}

  goToServices(): void {
    this.router.navigate(['/servicios']);
  }
}
