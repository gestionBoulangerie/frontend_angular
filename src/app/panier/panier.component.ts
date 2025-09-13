// components/panier/panier.component.ts
import { Component } from '@angular/core';
import { PanierService } from '../services/panier.service';
import { CommandeService } from '../services/commande.service';
import { CommandePayload } from '../model/commande';

@Component({
  selector: 'app-panier',
  templateUrl: './panier.component.html',
  styleUrls: ['./panier.component.css']
})
export class PanierComponent {
  modePaiement: 'especes' | 'carte_bancaire' | 'cheque' = 'especes';
  adresseLivraison: string = '';
  commentaire: string = '';

  constructor(
    public panierService: PanierService,
    private commandeService: CommandeService
  ) {}

  validerCommande(): void {
    const payload: CommandePayload = {
      mode_paiement: this.modePaiement,
      adresse_livraison: this.adresseLivraison,
      commentaire: this.commentaire,
      lignes: this.panierService.getPanier()
    };

    this.commandeService.passerCommande(payload).subscribe({
      next: (res) => {
        alert('✅ Commande passée avec succès !');
        console.log(res);
        this.panierService.viderPanier();
      },
      error: (err) => {
        alert('❌ Erreur lors de la commande : ' + err.error.message);
        console.error(err);
      }
    });
  }

  calculerTotal(): number {
  // Pour le moment on ne connaît que l'id → backend calculera le vrai prix
  // Ici on peut juste afficher la somme des quantités (ou prix si tu veux les rajouter plus tard)
  return this.panierService.getPanier().reduce(
    (acc, ligne) => acc + ligne.quantite,
    0
  );
}

}
