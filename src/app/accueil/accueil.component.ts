import { Component } from '@angular/core';
import { Produit } from '../model/produit';
import { Pack } from '../model/pack';
import { ProduitService } from '../services/produit.service';
import { PackService } from '../services/pack.service';
import { PanierService } from '../services/panier.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-accueil',
  templateUrl: './accueil.component.html',
  styleUrls: ['./accueil.component.css']
})
export class AccueilComponent {
  produits: Produit[] = [];
  packs: Pack[] = [];
  selectedPack?: Pack;
  showPackModal = false;
promos: Produit[] = [];
  constructor(
    private produitService: ProduitService,
    private packService: PackService,
    public panierService: PanierService,
    public auth: AuthService
  ) {}

ngOnInit(): void {
  this.loadProduits();
  this.loadPacks();
}

loadProduits(): void {
  this.produitService.getProduitsPublic().subscribe({
    next: (data) => {
      this.produits = data;
      this.promos = data.filter(p => p.prix !== p.prix_promo);
    },
    error: (err) => console.error('Erreur chargement produits', err)
  });
}

  loadPacks(): void {
    this.packService.getPacksPublic().subscribe({
      next: (data) => (this.packs = data),
      error: (err) => console.error('Erreur chargement packs', err)
    });
  }

  ajouterProduit(produit: Produit): void {
    this.panierService.ajouterProduit(produit, 1);
  }

  ajouterPack(pack: Pack): void {
    this.panierService.ajouterPack(pack, 1);
  }

  voirDetailsPack(pack: Pack) {
    this.selectedPack = pack;
    this.showPackModal = true;
  }

  fermerPackModal() {
    this.showPackModal = false;
    this.selectedPack = undefined;
  }
getProduitsPromo() {
  return this.produits.filter(p => p.prix !== p.prix_promo);
}



}
