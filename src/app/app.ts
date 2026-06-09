import {
  Component,
  inject,
  PLATFORM_ID
} from '@angular/core';

import {
  isPlatformBrowser
} from '@angular/common';

import {
  Router,
  NavigationEnd,
  RouterOutlet
} from '@angular/router';

import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',

  standalone: true,

  imports: [
    RouterOutlet
  ],

  templateUrl: './app.html',

  styleUrl: './app.css'
})

export class App {

  private platformId =
    inject(PLATFORM_ID);

  constructor(private router: Router) {

    if (
      isPlatformBrowser(this.platformId)
    ) {

      this.router.events
        .pipe(
          filter(event =>
            event instanceof NavigationEnd
          )
        )
        .subscribe(() => {

          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });

        });

    }

  }

}