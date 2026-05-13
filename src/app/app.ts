import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";
import { Footer } from "./footer/footer"; 
import { Carousal } from "./carousal/carousal";
import { Home } from "./home/home";
import { Cards } from "./cards/cards";
import { Contact } from "./contact/contact";
import { Product } from "./product/product";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, Footer, RouterOutlet, ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('e-commerce');
}
