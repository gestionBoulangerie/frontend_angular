import { Component } from '@angular/core';
import { Produit } from '../model/produit';
import { Pack } from '../model/pack';
import { ProduitService } from '../services/produit.service';
import { PackService } from '../services/pack.service';
import { PanierService } from '../services/panier.service';
import { AuthService } from '../services/auth.service';


@Component({
  selector: 'app-packs-liste',
  templateUrl: './packs-liste.component.html',
  styleUrl: './packs-liste.component.css'
})
export class PacksListeComponent {
  packs: Pack[] = [];
  showPanier: boolean = false; // pour ouvrir/fermer le modal panier

  constructor(
    private produitService: ProduitService,
    private packService: PackService,
    public panierService: PanierService,
    public auth: AuthService
  ) {}

  ngOnInit(): void {
    this.loadPacks();
  }


    get user() {
    return this.auth.getUser();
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
