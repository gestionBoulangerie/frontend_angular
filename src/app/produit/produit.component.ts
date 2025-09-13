import { Component, OnInit } from '@angular/core';
import { ProduitService } from '../services/produit.service';
import { CategorieService } from '../services/categorie.service';
import { Produit } from '../model/produit';
import { Categorie } from '../model/categorie';

@Component({
  selector: 'app-produits',
  templateUrl: './produit.component.html',
  styleUrls: ['./produit.component.css']
})
export class ProduitComponent implements OnInit {
  produits: Produit[] = [];
  categories: Categorie[] = [];
  nouveauProduit: Produit = new Produit();
  modeEdition = false;
  produitEnEdition: Produit = new Produit();
  loading = false;
  messageErreur = '';
  messageSucces = '';
  
  filteredProduits: Produit[] = [];

  // Filtres
  searchTerm: string = '';
  selectedCategory: string = '';

  // Variables pour le modal
  modalOuvert = false;
  
  fichierSelectionne?: File;
  previewUrl: string | ArrayBuffer | null = null;

  constructor(
    private produitService: ProduitService,
    private categorieService: CategorieService
  ) {}

  ngOnInit(): void {
    this.chargerProduits();
    this.chargerCategories();
  }

  // Charger tous les produits
  chargerProduits(): void {
    this.loading = true;
    this.produitService.getAll().subscribe({
      next: (data) => {
        this.produits = data;
        this.filteredProduits = [...this.produits]; // copie initiale
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des produits:', error);
        this.messageErreur = 'Erreur lors du chargement des produits';
        this.loading = false;
      }
    });
  }

    applyFilters(): void {
    this.filteredProduits = this.produits.filter(p => {
      const matchName = p.nom.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchCategory = this.selectedCategory ? p.categorie_id == +this.selectedCategory : true;
      return matchName && matchCategory;
    });
  }
  // Charger toutes les catégories
  chargerCategories(): void {
    this.categorieService.getAll().subscribe({
      next: (data) => {
        this.categories = data;
        console.log('Catégories chargées:', data);
      },
      error: (error) => {
        console.error('Erreur lors du chargement des catégories:', error);
        this.messageErreur = 'Erreur lors du chargement des catégories';
      }
    });
  }

  // Ajouter un nouveau produit
  ajouterProduit(): void {
    if (this.validerFormulaire(this.nouveauProduit)) {
      this.loading = true;
      this.sauvegarderNouveauProduit();
    } else {
      this.messageErreur = 'Veuillez remplir tous les champs obligatoires';
      setTimeout(() => this.messageErreur = '', 3000);
    }
  }

  // Sauvegarder le nouveau produit
  private sauvegarderNouveauProduit(): void {
    this.produitService.addProduit(this.nouveauProduit, this.fichierSelectionne).subscribe({
      next: (response) => {
        console.log('Produit ajouté:', response);
        this.messageSucces = 'Produit ajouté avec succès !';
        this.chargerProduits();
        this.fermerModal();
        this.loading = false;
        setTimeout(() => this.messageSucces = '', 3000);
      },
      error: (error) => {
        console.error('Erreur lors de l\'ajout du produit:', error);
        this.messageErreur = 'Erreur lors de l\'ajout du produit';
        this.loading = false;
        setTimeout(() => this.messageErreur = '', 3000);
      }
    });
  }

  // Supprimer un produit
  supprimerProduit(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      this.loading = true;
      this.produitService.deleteProduit(id).subscribe({
        next: () => {
          console.log('Produit supprimé');
          this.messageSucces = 'Produit supprimé avec succès !';
          this.chargerProduits();
          this.loading = false;
          setTimeout(() => this.messageSucces = '', 3000);
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          this.messageErreur = 'Erreur lors de la suppression du produit';
          this.loading = false;
          setTimeout(() => this.messageErreur = '', 3000);
        }
      });
    }
  }

  // Modifier un produit
modifierProduit(produit: Produit): void {
  this.modeEdition = true;
  this.produitEnEdition = { ...produit };
  this.modalOuvert = true;
  this.previewUrl = typeof produit.photo === 'string' ? produit.photo : null;
}


  // Getter pour obtenir le produit actif
get activeProduit(): Produit {
  if (!this.modeEdition && !this.nouveauProduit.allergenes) {
    this.nouveauProduit.allergenes = [];
  }
  if (this.modeEdition && !this.produitEnEdition.allergenes) {
    this.produitEnEdition.allergenes = [];
  }
  return this.modeEdition ? this.produitEnEdition : this.nouveauProduit;
}

  // Sauvegarder les modifications
  sauvegarderModifications(): void {
    if (this.validerFormulaire(this.produitEnEdition)) {
      this.loading = true;
      this.produitService.updateProduit(this.produitEnEdition.id, this.produitEnEdition, this.fichierSelectionne).subscribe({
        next: (response) => {
          console.log('Produit modifié:', response);
          this.messageSucces = 'Produit modifié avec succès !';
          this.chargerProduits();
          this.fermerModal();
          this.loading = false;
          setTimeout(() => this.messageSucces = '', 3000);
        },
        error: (error) => {
          console.error('Erreur lors de la modification:', error);
          this.messageErreur = 'Erreur lors de la modification du produit';
          this.loading = false;
          setTimeout(() => this.messageErreur = '', 3000);
        }
      });
    } else {
      this.messageErreur = 'Veuillez remplir tous les champs obligatoires';
      setTimeout(() => this.messageErreur = '', 3000);
    }
  }

onFileSelected(event: Event): void {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files[0]) {
    this.fichierSelectionne = input.files[0];

    // Créer un aperçu
    const reader = new FileReader();
    reader.onload = () => {
      this.previewUrl = reader.result; // result est string | ArrayBuffer
    };
    reader.readAsDataURL(this.fichierSelectionne); // convertit en base64
  }
}


  // Supprimer l'image sélectionnée
  supprimerImage(): void {
    this.fichierSelectionne = undefined;
    this.previewUrl = null;
    this.activeProduit.photo = '';
  }

  // Valider le formulaire
  private validerFormulaire(produit: Produit): boolean {
    return !!(produit.nom && 
             produit.description && 
             produit.prix >= 0 && 
             produit.stock >= 0 && 
             produit.categorie_id);
  }

  // Annuler l'édition
  annulerEdition(): void {
    this.modeEdition = false;
    this.produitEnEdition = new Produit();
  }

  // Réinitialiser le formulaire
  reinitialiserFormulaire(): void {
    this.nouveauProduit = new Produit();
    this.messageErreur = '';
    this.fichierSelectionne = undefined;
    this.previewUrl = null;
  }

  // Effacer les messages
  effacerMessages(): void {
    this.messageErreur = '';
    this.messageSucces = '';
  }

  // Ouvrir modal pour ajouter
  ouvrirModalAjout(): void {
    this.modeEdition = false;
    this.nouveauProduit = new Produit();
    this.modalOuvert = true;
    this.fichierSelectionne = undefined;
    this.previewUrl = null;
    this.effacerMessages();
  }

ouvrirModalModification(produit: Produit): void {
  this.modeEdition = true;
  this.produitEnEdition = { ...produit };

  // Assure que les allergènes sont un tableau
  this.produitEnEdition.allergenes = produit.allergenes || [];

  // Catégorie comme number
  this.produitEnEdition.categorie_id = Number(produit.categorie_id);

  this.previewUrl = typeof produit.photo === 'string' ? produit.photo : null;
  this.modalOuvert = true;
  this.effacerMessages();
}



  // Fermer le modal
  fermerModal(): void {
    this.modalOuvert = false;
    this.modeEdition = false;
    this.nouveauProduit = new Produit();
    this.produitEnEdition = new Produit();
    this.fichierSelectionne = undefined;
    this.previewUrl = null;
    this.effacerMessages();
  }

  // Obtenir le nom de la catégorie
  getNomCategorie(categorieId: number): string {
    const categorie = this.categories.find(c => c.id === categorieId);
    return categorie ? categorie.nom : 'Non définie';
  }

  // Toggle disponibilité
  toggleDisponibilite(produit: Produit): void {
    const produitModifie = { ...produit };
    produitModifie.disponible = !produitModifie.disponible;
    
    this.produitService.updateProduit(produit.id, produitModifie).subscribe({
      next: () => {
        this.chargerProduits();
        this.messageSucces = `Produit ${produitModifie.disponible ? 'activé' : 'désactivé'} avec succès !`;
        setTimeout(() => this.messageSucces = '', 3000);
      },
      error: (error) => {
        console.error('Erreur lors de la modification:', error);
        this.messageErreur = 'Erreur lors de la modification du statut';
        setTimeout(() => this.messageErreur = '', 3000);
      }
    });
  }
  listeAllergenes = ["Gluten", "Lait", "Oeuf", "Arachides"];


onAllergeneChange(event: any) {
  const value = event.target.value;
  if (event.target.checked) {
    this.activeProduit.allergenes.push(value);
  } else {
    this.activeProduit.allergenes =
      this.activeProduit.allergenes.filter(a => a !== value);
  }
}

}
