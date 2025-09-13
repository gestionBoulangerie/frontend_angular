import { Component, OnInit } from '@angular/core';
import { Commande } from '../model/commande';
import { CommandeService } from '../services/commande.service';

@Component({
  selector: 'app-mycommandes',
  templateUrl: './mycommandes.component.html',
  styleUrl: './mycommandes.component.css'
})
export class MycommandesComponent implements OnInit {

  constructor ( private commandeService:CommandeService) { }

    commandes: Commande[] = [];
  commandeSelectionnee: Commande | null = null;
  isLoading = false;
  errorMessage = '';



  ngOnInit(): void {
   this.loadCommandes();
  }




    loadCommandes(): void {
    this.isLoading = true;
    this.commandeService.mesCommandes().subscribe({
      next: (data) => {
        this.commandes = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Erreur lors du chargement des commandes';
        this.isLoading = false;
      }
    });
  }

  voirDetails(id: number): void {
    this.commandeService.getById(id).subscribe({
      next: (commande) => {
        this.commandeSelectionnee = commande;
      },
      error: () => alert('Impossible de charger les détails')
    });
  }

    getTotalHT(mtt:number): number {
    return mtt/1.18;
  }
  fermerDetails(): void {
    this.commandeSelectionnee = null;
  }
  annulerCommande(commande: Commande): void {
    if (confirm('Voulez-vous vraiment annuler cette commande ?')) {
      this.commandeService.annuler(commande.id).subscribe({
        next: () => commande.statut = 'annulee',
        error: () => alert('Erreur lors de l\'annulation')
      });
    }
  }
}
