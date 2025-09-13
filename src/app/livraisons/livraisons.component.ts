import { Component, OnInit } from '@angular/core';
import { Livraison, LivraisonService } from '../services/livraison.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-livraisons',
  templateUrl: './livraisons.component.html',
  styleUrls: ['./livraisons.component.css']
})
export class LivraisonsComponent implements OnInit {
  livraisons: Livraison[] = [];
  livraisonActive: Livraison | null = null;
 livraisonsFiltrees: Livraison[] = [];


    filtreClient: string = '';
  filtreStatut: string = '';
  filtreDate: string = '';
  modalOuvert = false;
  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(private livraisonService: LivraisonService,public auth:AuthService) {}

  ngOnInit(): void {
    this.chargerLivraisons();
  }

  // Charger toutes les livraisons
 chargerLivraisons(): void {
    this.loading = true;
    this.livraisonService.getAll().subscribe({
      next: (data) => {
        this.livraisons = data;
        this.appliquerFiltres(); // appliquer filtres dès chargement
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur chargement livraisons:', err);
        this.errorMessage = 'Impossible de charger les livraisons';
        this.loading = false;
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

   appliquerFiltres(): void {
    this.livraisonsFiltrees = this.livraisons.filter(l => {
      const clientMatch = !this.filtreClient || 
        (`${l.commande?.client?.nom} ${l.commande?.client?.prenom}`.toLowerCase().includes(this.filtreClient.toLowerCase()));

      const statutMatch = !this.filtreStatut || l.statut === this.filtreStatut;

      const dateMatch = !this.filtreDate || l.date_prevue?.startsWith(this.filtreDate);

      return clientMatch && statutMatch && dateMatch;
    });
  }


  // Ouvrir le modal pour modifier
  ouvrirModal(livraison: Livraison): void {
    this.livraisonActive = { ...livraison };
    this.modalOuvert = true;
  }

  // Fermer le modal
  fermerModal(): void {
    this.modalOuvert = false;
    this.livraisonActive = null;
  }

  // Sauvegarder les modifications
sauvegarderLivraison(): void {
  if (!this.livraisonActive?.id) return;

  this.loading = true;

  // Si une date prévue est renseignée => planification
  if (this.livraisonActive.date_prevue) {
    this.livraisonService.planifier(this.livraisonActive.id, {
      date_prevue: this.livraisonActive.date_prevue,
      livreur: this.livraisonActive.livreur
    }).subscribe({
      next: () => {
        this.successMessage = 'Livraison planifiée avec succès ✅';
        this.fermerModal();
        this.chargerLivraisons();
        this.loading = false;
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        console.error('Erreur planification:', err);
        this.errorMessage = 'Erreur lors de la planification';
        this.loading = false;
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  } else {
    // Sinon => mise à jour du statut
    this.livraisonService.updateStatut(this.livraisonActive.id, {
      statut: this.livraisonActive.statut,
      livreur: this.livraisonActive.livreur,
      commentaire: this.livraisonActive.commentaire
    }).subscribe({
      next: () => {
        this.successMessage = 'Livraison mise à jour avec succès ✅';
        this.fermerModal();
        this.chargerLivraisons();
        this.loading = false;
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        console.error('Erreur update:', err);
        this.errorMessage = 'Erreur lors de la mise à jour';
        this.loading = false;
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }
}

}
