import { Component, OnInit, HostListener } from '@angular/core';
import { Promotion } from '../model/promotion';
import { PromotionService } from '../services/promotion.service';
import { Produit } from '../model/produit';
import { ProduitService } from '../services/produit.service';

@Component({
  selector: 'app-promotion',
  templateUrl: './promotion.component.html',
  styleUrls: ['./promotion.component.css']
})
export class PromotionComponent implements OnInit {
  promotions: Promotion[] = [];
  promotionActive: Promotion = this.creerPromotionParDefaut();
  modalOuvert = false;
  modeEdition = false;
  produitsDisponibles: Produit[] = [];
  promotionActiveIds: number[] = [];

  // 🔹 Nouvelles propriétés pour le sélecteur moderne
  dropdownOpen = false;
  rechercheTerme = '';
  produitsFiltres: Produit[] = [];
  produitsInvalid = false;

  successMessage = '';
  errorMessage = '';

  constructor(private promotionService: PromotionService,
              private produitService: ProduitService
  ) {}

  ngOnInit(): void {
    this.loadPromotions();
    this.loadProduits();
  }

  loadProduits(): void {
    this.produitService.getAll().subscribe({
      next: (data) => {
        this.produitsDisponibles = data;
        this.produitsFiltres = [...data]; // Initialiser les produits filtrés
      },
      error: (err) => console.error('Erreur chargement produits', err)
    });
  }

  // 🔹 Charger toutes les promotions
  loadPromotions(): void {
    this.promotionService.getAll().subscribe({
      next: (data) => {
        this.promotions = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des promotions', err);
        this.errorMessage = 'Impossible de charger les promotions';
      }
    });
  }

  // 🔹 Créer un objet vide par défaut
  creerPromotionParDefaut(): Promotion {
    return {
      id: 0,
      nom: '',
      description: '',
      type_reduction: 'pourcentage',
      valeur_reduction: 0,
      date_debut: '',
      date_fin: '',
      conditions: '',
      actif: true,
      produits: []
    };
  }

  // 🔹 Ouvrir le modal (ajout ou édition)
  ouvrirModal(promo?: Promotion): void {
    if (promo) {
      this.modeEdition = true;
      this.promotionActive = { ...promo };
      // Extraire les IDs pour le formulaire
      this.promotionActiveIds = promo.produits.map(p => p.id);
    } else {
      this.modeEdition = false;
      this.promotionActive = this.creerPromotionParDefaut();
      this.promotionActiveIds = [];
    }
    this.reinitialiserSelecteur();
    this.modalOuvert = true;
  }

  // 🔹 Fermer le modal
  fermerModal(): void {
    this.modalOuvert = false;
    this.reinitialiserSelecteur();
    this.errorMessage = '';
    this.successMessage = '';
  }

  // 🔹 Sauvegarder (ajout ou édition)
  sauvegarderPromotion(): void {
    // Valider la sélection des produits
    this.validerSelection();
    if (this.produitsInvalid) {
      this.errorMessage = 'Veuillez sélectionner au moins un produit';
      return;
    }

    const payload = {
      ...this.promotionActive,
      produits: this.promotionActiveIds
    };

    if (this.modeEdition) {
      this.promotionService.updatePromotion(this.promotionActive.id, payload).subscribe({
        next: () => {
          this.loadPromotions();
          this.successMessage = 'Promotion modifiée avec succès';
          this.fermerModal();
        },
        error: () => this.errorMessage = 'Erreur lors de la modification de la promotion'
      });
    } else {
      this.promotionService.addPromotion(payload).subscribe({
        next: () => {
          this.loadPromotions();
          this.successMessage = 'Promotion ajoutée avec succès';
          this.fermerModal();
        },
        error: () => this.errorMessage = 'Erreur lors de l\'ajout de la promotion'
      });
    }
  }

  // 🔹 Supprimer
  supprimerPromotion(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cette promotion ?')) {
      this.promotionService.deletePromotion(id).subscribe({
        next: () => {
          this.promotions = this.promotions.filter(p => p.id !== id);
          this.successMessage = 'Promotion supprimée avec succès';
        },
        error: () => {
          this.errorMessage = 'Erreur lors de la suppression de la promotion';
        }
      });
    }
  }

  // 🔹 ========== MÉTHODES POUR LE SÉLECTEUR MODERNE ==========

  // Ouvrir/fermer le dropdown
  toggleDropdown(): void {
    this.dropdownOpen = !this.dropdownOpen;
    if (this.dropdownOpen) {
      this.filtrerProduits();
      // Focus sur la barre de recherche après un court délai
      setTimeout(() => {
        const searchInput = document.querySelector('.products-search input') as HTMLInputElement;
        if (searchInput) {
          searchInput.focus();
        }
      }, 100);
    }
  }

  // Fermer le dropdown en cliquant à l'extérieur
  @HostListener('document:click', ['$event'])
  fermerDropdownExterieur(event: any): void {
    const selecteur = event.target.closest('.produits-selector');
    if (!selecteur && this.dropdownOpen) {
      this.dropdownOpen = false;
      this.rechercheTerme = '';
    }
  }

  // Gérer le changement de la recherche
  onRechercheChange(event: any): void {
    this.rechercheTerme = event.target.value;
    this.filtrerProduits();
  }

  // Filtrer les produits selon la recherche
  filtrerProduits(): void {
    if (!this.rechercheTerme.trim()) {
      this.produitsFiltres = [...this.produitsDisponibles];
    } else {
      const terme = this.rechercheTerme.toLowerCase().trim();
      this.produitsFiltres = this.produitsDisponibles.filter(produit =>
        produit.nom.toLowerCase().includes(terme)
      );
    }
  }

  // Sélectionner/désélectionner un produit
  toggleProduit(produitId: number): void {
    const index = this.promotionActiveIds.indexOf(produitId);
    if (index > -1) {
      this.promotionActiveIds.splice(index, 1);
    } else {
      this.promotionActiveIds.push(produitId);
    }
    this.validerSelection();
  }

  // Retirer un produit spécifique
  retirerProduit(produitId: number, event: Event): void {
    event.stopPropagation(); // Empêcher la propagation du clic
    const index = this.promotionActiveIds.indexOf(produitId);
    if (index > -1) {
      this.promotionActiveIds.splice(index, 1);
    }
    this.validerSelection();
  }

  // Vérifier si un produit est sélectionné
  isProduitSelectionne(produitId: number): boolean {
    return this.promotionActiveIds.includes(produitId);
  }

  // Obtenir le nom d'un produit par son ID
  getProduitNom(produitId: number): string {
    const produit = this.produitsDisponibles.find(p => p.id === produitId);
    return produit ? produit.nom : `Produit ${produitId}`;
  }

  // TrackBy functions pour l'optimisation Angular
  trackByProduitId(index: number, produitId: number): number {
    return produitId;
  }

  trackByProduit(index: number, produit: Produit): number {
    return produit.id;
  }

  // Valider la sélection des produits
  validerSelection(): void {
    this.produitsInvalid = this.promotionActiveIds.length === 0;
  }

  // Réinitialiser le sélecteur
  reinitialiserSelecteur(): void {
    this.dropdownOpen = false;
    this.rechercheTerme = '';
    this.produitsFiltres = [...this.produitsDisponibles];
    this.produitsInvalid = false;
  }



  promotionsProduitsVisibles: { [key: number]: boolean } = {};

  // ... vos méthodes existantes ...

  // Méthode pour afficher/masquer les produits d'une promotion
  toggleProduitsVisibles(promotionId: number): void {
    this.promotionsProduitsVisibles[promotionId] = !this.promotionsProduitsVisibles[promotionId];
  }

  // Méthode pour vérifier si les produits sont visibles
  sontProduitsVisibles(promotionId: number): boolean {
    return this.promotionsProduitsVisibles[promotionId] || false;
  }

  // Méthode pour obtenir les produits à afficher (limités ou tous)
  getProduitsAffichage(promo: Promotion): Produit[] {
    if (!promo.produits) return [];
    
    const limite = 5;
    const tousVisibles = this.sontProduitsVisibles(promo.id || 0);
    
    return tousVisibles ? promo.produits : promo.produits.slice(0, limite);
  }

  // Méthode pour calculer le nombre de produits cachés
  getNombreProduitsRestants(promo: Promotion): number {
    if (!promo.produits) return 0;
    return Math.max(0, promo.produits.length - 5);
  }

}