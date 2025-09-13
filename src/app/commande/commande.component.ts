import { Component, OnInit } from '@angular/core';
import { Commande } from '../model/commande';
import { CommandeService } from '../services/commande.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-commandes',
  templateUrl: './commande.component.html',
  styleUrls: ['./commande.component.scss']
})
export class CommandeComponent implements OnInit {
  commandes: Commande[] = [];
  commandesFiltrees: Commande[] = [];

  commandeSelectionnee: Commande | null = null;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  // 🔎 Filtres
  filtreStatut: string = '';
  rechercheClient: string = '';
  filtreDate: string = '';

  constructor(private commandeService: CommandeService, public auth: AuthService) {}

  ngOnInit(): void {
    this.loadCommandes();
  }

  loadCommandes(): void {
    this.isLoading = true;
    this.commandeService.getAll().subscribe({
      next: (data) => {
        this.commandes = data;
        this.commandesFiltrees = data; // initial
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Erreur lors du chargement des commandes';
        this.isLoading = false;
      }
    });
  }

  appliquerFiltres(): void {
    this.commandesFiltrees = this.commandes.filter(c => {
      const matchStatut = this.filtreStatut ? c.statut === this.filtreStatut : true;
      const matchRecherche = this.rechercheClient
        ? (c.client.nom + ' ' + c.client.prenom).toLowerCase().includes(this.rechercheClient.toLowerCase())
        : true;
      const matchDate = this.filtreDate
        ? new Date(c.created_at).toDateString() === new Date(this.filtreDate).toDateString()
        : true;

      return matchStatut && matchRecherche && matchDate;
    });
  }

  // ✅ reste identique : voirDetails, fermerDetails, changerStatut, annulerCommande
  voirDetails(id: number): void {
    this.commandeService.getById(id).subscribe({
      next: (commande) => {
        this.commandeSelectionnee = commande;
      },
      error: () => alert('Impossible de charger les détails')
    });
  }

  fermerDetails(): void {
    this.commandeSelectionnee = null;
  }

  getTotalHT(mtt:number): number {
    return mtt/1.8;
  }
  changerStatut(c: Commande, event: Event) {
    const newStatut = (event.target as HTMLSelectElement).value;
    this.commandeService.updateStatut(c.id, newStatut).subscribe({
      next: () => {
        const newStatut = (event.target as HTMLSelectElement).value as Commande["statut"];
c.statut = newStatut;


        this.appliquerFiltres();
        alert(' mise à jour statut')
      },
      error: () => alert('Erreur mise à jour statut')
    });
  }

  annulerCommande(commande: Commande): void {
    if (confirm('Voulez-vous vraiment annuler cette commande ?')) {
      this.commandeService.annuler(commande.id).subscribe({
        next: () => {
          commande.statut = 'annulee';
          this.appliquerFiltres();
        },
        error: () => alert('Erreur lors de l\'annulation')
      });
    }
  }
}
