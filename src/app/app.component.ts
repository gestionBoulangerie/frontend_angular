import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';
import { PanierService } from './services/panier.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  mobileMenuActive = false;
  showPanier = false;

  constructor(public auth: AuthService, 
    public panierService: PanierService) {}

  get user() {
    return this.auth.getUser();
  }

  toggleMobileMenu() {
    this.mobileMenuActive = !this.mobileMenuActive;
  }

  closeMobileMenu() {
    this.mobileMenuActive = false;
  }


  togglePanier() {
    this.showPanier = !this.showPanier;
  }


  logout() {
    this.auth.logout();
    window.location.href = '/login'; // redirige vers login
  }
}
