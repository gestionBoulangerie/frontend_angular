// services/panier.service.ts
import { Injectable } from '@angular/core';
import { Produit } from '../model/produit';
import { Pack } from '../model/pack';
import { LigneCommandePayload } from '../model/commande';

@Injectable({
  providedIn: 'root'
})
export class PanierService {
  private lignes: LigneCommandePayload[] = [];

  getPanier(): LigneCommandePayload[] {
    return this.lignes;
  }

  ajouterProduit(produit: Produit, quantite: number = 1): void {
    const existante = this.lignes.find(
      l => l.type_ligne === 'produit_individuel' && l.produit_id === produit.id
    );

    if (existante) {
      existante.quantite += quantite; // 🔼 Incrémente la quantité
    } else {
      this.lignes.push({
        type_ligne: 'produit_individuel',
        produit_id: produit.id,
        quantite
      });
    }
  }

  ajouterPack(pack: Pack, quantite: number = 1): void {
    const existante = this.lignes.find(
      l => l.type_ligne === 'pack' && l.pack_id === pack.id
    );

    if (existante) {
      existante.quantite += quantite; // 🔼 Incrémente la quantité
    } else {
      this.lignes.push({
        type_ligne: 'pack',
        pack_id: pack.id,
        quantite
      });
    }
  }

  viderPanier(): void {
    this.lignes = [];
  }

  supprimerLigne(index: number): void {
    this.lignes.splice(index, 1);
  }
}
