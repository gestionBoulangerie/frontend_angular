import { Component, OnInit } from '@angular/core';
import { CategorieService } from '../services/categorie.service';
import { Categorie } from '../model/categorie';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css']
})
export class CategoriesComponent implements OnInit {
  categories: Categorie[] = [];
  nouvelleCategorie: Categorie = new Categorie();
  modeEdition = false;
  categorieEnEdition: Categorie = new Categorie();
  loading = false;
  messageErreur = '';
  messageSucces = '';
  
  // NOUVELLE VARIABLE :
  modalOuvert = false;

  constructor(private categorieService: CategorieService) {}

  ngOnInit(): void {
    this.chargerCategories();
  }

  // Charger toutes les catégories
  chargerCategories(): void {
    this.loading = true;
    this.categorieService.getAll().subscribe({
      next: (data) => {
        this.categories = data;
        this.loading = false;
        console.log('Catégories chargées:', data);
      },
      error: (error) => {
        console.error('Erreur lors du chargement des catégories:', error);
        this.messageErreur = 'Erreur lors du chargement des catégories';
        this.loading = false;
      }
    });
  }

  // Ajouter une nouvelle catégorie (MODIFIÉE)
  ajouterCategorie(): void {
    if (this.nouvelleCategorie.nom && this.nouvelleCategorie.description) {
      this.loading = true;
      this.categorieService.addCategrie(this.nouvelleCategorie).subscribe({
        next: (response) => {
          console.log('Catégorie ajoutée:', response);
          this.messageSucces = 'Catégorie ajoutée avec succès !';
          this.chargerCategories();
          this.fermerModal(); // FERMER LE MODAL
          this.loading = false;
          
          setTimeout(() => this.messageSucces = '', 3000);
        },
        error: (error) => {
          console.error('Erreur lors de l\'ajout de la catégorie:', error);
          this.messageErreur = 'Erreur lors de l\'ajout de la catégorie';
          this.loading = false;
          
          setTimeout(() => this.messageErreur = '', 3000);
        }
      });
    } else {
      this.messageErreur = 'Veuillez remplir tous les champs obligatoires';
      setTimeout(() => this.messageErreur = '', 3000);
    }
  }

  // Supprimer une catégorie
  supprimerCategorie(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?')) {
      this.loading = true;
      
      this.categorieService.deleteCategorie(id).subscribe({
        next: () => {
          console.log('Catégorie supprimée');
          this.messageSucces = 'Catégorie supprimée avec succès !';
          this.chargerCategories(); // Recharger la liste
          this.loading = false;
          
          setTimeout(() => this.messageSucces = '', 3000);
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          this.messageErreur = 'Erreur lors de la suppression de la catégorie';
          this.loading = false;
          
          setTimeout(() => this.messageErreur = '', 3000);
        }
      });
    }
  }
    // NOUVELLE MÉTHODE À AJOUTER pour modifier une catégorie :
  modifierCategorie(categorie: Categorie): void {
    this.modeEdition = true;
    this.categorieEnEdition = { ...categorie };
    this.modalOuvert = true; // Ouvrir le modal en mode édition
  }


get activeCategorie() {
  return this.modeEdition ? this.categorieEnEdition : this.nouvelleCategorie;
}


 // Sauvegarder les modifications (MODIFIÉE)
  sauvegarderModifications(): void {
    if (this.categorieEnEdition.nom && this.categorieEnEdition.description) {
      this.loading = true;
      this.categorieService.updateCategorie(this.categorieEnEdition.id, this.categorieEnEdition).subscribe({
        next: (response) => {
          console.log('Catégorie modifiée:', response);
          this.messageSucces = 'Catégorie modifiée avec succès !';
          this.chargerCategories();
          this.fermerModal(); // FERMER LE MODAL
          this.loading = false;
          
          setTimeout(() => this.messageSucces = '', 3000);
        },
        error: (error) => {
          console.error('Erreur lors de la modification:', error);
          this.messageErreur = 'Erreur lors de la modification de la catégorie';
          this.loading = false;
          
          setTimeout(() => this.messageErreur = '', 3000);
        }
      });
    } else {
      this.messageErreur = 'Veuillez remplir tous les champs obligatoires';
      setTimeout(() => this.messageErreur = '', 3000);
    }
  }


  // Annuler l'édition
  annulerEdition(): void {
    this.modeEdition = false;
    this.categorieEnEdition = new Categorie();
  }

  // Réinitialiser le formulaire
  reinitialiserFormulaire(): void {
    this.nouvelleCategorie = new Categorie();
    this.messageErreur = '';
  }

  // Effacer les messages
  effacerMessages(): void {
    this.messageErreur = '';
    this.messageSucces = '';
  }


    // NOUVELLES MÉTHODES POUR LE MODAL :

  // Ouvrir modal pour ajouter
  ouvrirModalAjout(): void {
    this.modeEdition = false;
    this.nouvelleCategorie = new Categorie();
    this.modalOuvert = true;
    this.effacerMessages();
  }

  // Ouvrir modal pour modifier  
  ouvrirModalModification(categorie: Categorie): void {
    this.modeEdition = true;
    this.categorieEnEdition = { ...categorie }; // Copie de l'objet
    this.modalOuvert = true;
    this.effacerMessages();
  }

    // Fermer le modal
  fermerModal(): void {
    this.modalOuvert = false;
    this.modeEdition = false;
    this.nouvelleCategorie = new Categorie();
    this.categorieEnEdition = new Categorie();
    this.effacerMessages();
  }
}