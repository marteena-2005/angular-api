import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Home } from './home/home';
import { Products } from './products/products';
import { Contact } from './contact/contact';
import { Card } from './card/card';
import { Singlepage } from './singlepage/singlepage';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar,Home,Products,Contact,Card,Singlepage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular3');
}
