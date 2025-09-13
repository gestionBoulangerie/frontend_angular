import { Component, OnInit } from '@angular/core';
import { PackService } from '../services/pack.service';
import { ProduitService } from '../services/produit.service';
import { Pack, DetailPack } from '../model/pack';
import { Produit } from '../model/produit';

@Component({
  selector: 'app-packs',
  templateUrl: './pack.component.html',
  styleUrls: ['./pack.component.css']
})
export class PackComponent implements OnInit {
  packs: Pack[] = [];
  produits: Produit[] = [];
  packActif: Pack = { nom: '', prix: 0, reduction: 0, actif: true, detailPacks: [] };
  modalOuvert = false;
  modeEdition = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(
    private packService: PackService,
    private produitService: ProduitService
  ) {}

  ngOnInit(): void {
    this.chargerPacks();
    this.chargerProduits();
  }

  chargerPacks(): void {
    this.packService.getAll().subscribe(data => this.packs = data);
  }

  chargerProduits(): void {
    this.produitService.getAll().subscribe(data =>
      this.produits = data.map(p => ({ ...p, prix: parseFloat(p.prix as any) }))
    );
  }

  ouvrirModal(pack?: Pack): void {
    this.modeEdition = !!pack;
    this.packActif = pack
      ? { ...pack, detailPacks: pack.detailPacks ? [...pack.detailPacks] : [] }
      : { nom: '', prix: 0, reduction: 0, actif: true, detailPacks: [] };
    this.modalOuvert = true;
  }

  fermerModal(): void {
    this.modalOuvert = false;
    this.packActif = { nom: '', prix: 0, reduction: 0, actif: true, detailPacks: [] };
  }

  sauvegarderPack(): void {
    if (!this.packActif.detailPacks || this.packActif.detailPacks.length === 0) {
      this.errorMessage = "Veuillez ajouter au moins un produit au pack.";
      this.successMessage = null;
      return;
    }

    const payload = {
      nom: this.packActif.nom,
      description: this.packActif.description,
      prix: this.packActif.prix.toString(),
      reduction: this.packActif.reduction?.toString() || "0",
      actif: this.packActif.actif ?? true,
      produits: this.packActif.detailPacks.map(dp => ({
        produit_id: dp.produit_id,
        quantite: dp.quantite
      }))
    };

    if (this.modeEdition && this.packActif.id) {
      this.packService.updatePack(this.packActif.id,payload).subscribe({
        next: () => {
          this.successMessage = "✅ Pack modifié avec succès";
          this.errorMessage = null;
          this.chargerPacks();
          this.fermerModalAvecDelay();
        },
        error: () => {
          this.errorMessage = "❌ Erreur lors de la modification du pack";
          this.successMessage = null;
        }
      });
    } else {
      this.packService.addPack(payload).subscribe({
        next: () => {
          this.successMessage = "✅ Pack ajouté avec succès";
          this.errorMessage = null;
          this.chargerPacks();
          this.fermerModalAvecDelay();
        },
        error: () => {
          this.errorMessage = "❌ Erreur lors de l’ajout du pack";
          this.successMessage = null;
        }
      });
    }
  }

  fermerModalAvecDelay(): void {
    setTimeout(() => {
      this.fermerModal();
      this.successMessage = null;
      this.errorMessage = null;
    }, 2000);
  }

  supprimerPack(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer ce pack ?')) {
      this.packService.deletePack(id).subscribe({
        next: () => {
          this.successMessage = "✅ Pack supprimé avec succès";
          this.errorMessage = null;
          this.chargerPacks();
        },
        error: () => {
          this.errorMessage = "❌ Erreur lors de la suppression du pack";
          this.successMessage = null;
        }
      });
    }
  }

  // Gestion des produits dans le pack actif
  isProduitInPack(produitId: number): boolean {
    return !!this.packActif.detailPacks?.find(p => p.produit_id === produitId);
  }

  getQuantiteProduit(produitId: number): number {
    const dp = this.packActif.detailPacks?.find(p => p.produit_id === produitId);
    return dp ? dp.quantite : 1;
  }

  setQuantiteProduit(produitId: number, quantite: number): void {
    const dp = this.packActif.detailPacks?.find(p => p.produit_id === produitId);
    if (dp) dp.quantite = quantite;
  }

  toggleProduit(produit: Produit, event: any): void {
    if (!this.packActif.detailPacks) this.packActif.detailPacks = [];

    if (event.target.checked) {
      if (!this.isProduitInPack(produit.id)) {
        this.packActif.detailPacks.push({ produit_id: produit.id, quantite: 1, prix_reference: produit.prix });
      }
    } else {
      this.packActif.detailPacks = this.packActif.detailPacks.filter(p => p.produit_id !== produit.id);
    }
  }
}
