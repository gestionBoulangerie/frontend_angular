import { Component, OnInit } from '@angular/core';
import { Produit } from '../model/produit';
import { Pack } from '../model/pack';
import { ProduitService } from '../services/produit.service';
import { PackService } from '../services/pack.service';
import { PanierService } from '../services/panier.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-produits-liste',
  templateUrl: './produits-liste.component.html',
  styleUrls: ['./produits-liste.component.css']
})
export class ProduitsListeComponent implements OnInit {
   produits: Produit[] = [];
  showPanier: boolean = false; // pour ouvrir/fermer le modal panier

  constructor(
    private produitService: ProduitService,
    private packService: PackService,
    public panierService: PanierService,
    public auth: AuthService
  ) {}

  ngOnInit(): void {
    this.loadProduits();
  }


    get user() {
    return this.auth.getUser();
  }
  loadProduits(): void {
    this.produitService.getProduitsPublic().subscribe({
      next: (data) => (this.produits = data),
      error: (err) => console.error('Erreur chargement produits', err)
    });
  }


  ajouterProduit(produit: Produit): void {
    this.panierService.ajouterProduit(produit, 1);
  }

  ajouterPack(pack: Pack): void {
    this.panierService.ajouterPack(pack, 1);
  }

  togglePanier(): void {
    this.showPanier = !this.showPanier;
  }
selectedPack?: Pack;
showPackModal = false;

voirDetailsPack(pack: Pack) {
  this.selectedPack = pack;
  this.showPackModal = true;
}

fermerPackModal() {
  this.showPackModal = false;
  this.selectedPack = undefined;
}
}