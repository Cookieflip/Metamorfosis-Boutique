import { Component } from '@angular/core';
import { Header } from '../../components/header/header';
import { Hero } from '../../components/hero/hero';
import { Footer } from '../../components/footer/footer';
import { Services } from '../../components/services/services';
import { About } from '../../components/about/about';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Header, Hero, Footer, Services, About],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
 
}
