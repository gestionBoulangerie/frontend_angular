import { Component, OnInit } from '@angular/core';
import { User } from '../model/user';
import { UserService } from '../services/user';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
 users: User[] = [];
filteredUsers: User[] = [];

searchTerm: string = '';
selectedRole: string = '';

  // Ajout / Edition
  nouveauUser: User = new User();
  userEnEdition: User = new User();
  modeEdition = false;

  // Modal
  modalOuvert = false;

  // Messages et état
  loading = false;
  messageErreur = '';
  messageSucces = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.chargerUsers();
  }

// Charger tous les utilisateurs
chargerUsers(): void {
  this.loading = true;
  this.userService.getAll().subscribe({
    next: (data) => {
      this.users = data;
      this.filteredUsers = [...this.users]; // copie initiale
      this.loading = false;
    },
    error: (error) => {
      console.error('Erreur lors du chargement des utilisateurs:', error);
      this.messageErreur = 'Erreur lors du chargement des utilisateurs';
      this.loading = false;
    }
  });
}

// Filtrer les utilisateurs
filtrerUsers(): void {
  this.filteredUsers = this.users.filter(user => {
    const matchNomPrenom =
      (user.nom?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      user.prenom?.toLowerCase().includes(this.searchTerm.toLowerCase()));

    const matchRole =
      this.selectedRole === '' || user.role === this.selectedRole;

    return matchNomPrenom && matchRole;
  });
}

  // Getter pour obtenir le user actif (ajout ou édition)
  get activeUser(): User {
    return this.modeEdition ? this.userEnEdition : this.nouveauUser;
  }

  // Ajouter un utilisateur
  ajouterUser(): void {
    if (this.validerFormulaire(this.nouveauUser)) {
      this.loading = true;
      this.userService.create(this.nouveauUser).subscribe({
        next: (response) => {
          console.log('Utilisateur ajouté:', response);
          this.messageSucces = 'Utilisateur ajouté avec succès !';
          this.chargerUsers();
          this.fermerModal();
          this.loading = false;
          setTimeout(() => this.messageSucces = '', 3000);
        },
        error: (error) => {
          console.error('Erreur lors de l\'ajout:', error);
          this.messageErreur = 'Erreur lors de l\'ajout de l\'utilisateur';
          this.loading = false;
          setTimeout(() => this.messageErreur = '', 3000);
        }
      });
    } else {
      this.messageErreur = 'Veuillez remplir tous les champs obligatoires';
      setTimeout(() => this.messageErreur = '', 3000);
    }
  }

  // Modifier un utilisateur
  modifierUser(user: User): void {
    this.modeEdition = true;
    this.userEnEdition = { ...user };
    this.modalOuvert = true;
  }

  // Sauvegarder les modifications
  sauvegarderModifications(): void {
    if (this.validerFormulaire(this.userEnEdition)) {
      this.loading = true;
      this.userService.update(Number(this.userEnEdition.id), this.userEnEdition).subscribe({
        next: (response) => {
          console.log('Utilisateur modifié:', response);
          this.messageSucces = 'Utilisateur modifié avec succès !';
          this.chargerUsers();
          this.fermerModal();
          this.loading = false;
          setTimeout(() => this.messageSucces = '', 3000);
        },
        error: (error) => {
          console.error('Erreur lors de la modification:', error);
          this.messageErreur = 'Erreur lors de la modification de l\'utilisateur';
          this.loading = false;
          setTimeout(() => this.messageErreur = '', 3000);
        }
      });
    } else {
      this.messageErreur = 'Veuillez remplir tous les champs obligatoires';
      setTimeout(() => this.messageErreur = '', 3000);
    }
  }

  // Supprimer un utilisateur
  supprimerUser(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      this.loading = true;
      this.userService.delete(id).subscribe({
        next: () => {
          console.log('Utilisateur supprimé');
          this.messageSucces = 'Utilisateur supprimé avec succès !';
          this.chargerUsers();
          this.loading = false;
          setTimeout(() => this.messageSucces = '', 3000);
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          this.messageErreur = 'Erreur lors de la suppression de l\'utilisateur';
          this.loading = false;
          setTimeout(() => this.messageErreur = '', 3000);
        }
      });
    }
  }

  // Validation du formulaire
  private validerFormulaire(user: User): boolean {
    return !!(user.nom && user.prenom && user.email && user.role);
  }

  // Réinitialiser le formulaire
  reinitialiserFormulaire(): void {
    this.nouveauUser = new User();
    this.messageErreur = '';
  }

  // Effacer les messages
  effacerMessages(): void {
    this.messageErreur = '';
    this.messageSucces = '';
  }

  // Ouvrir modal pour ajout
  ouvrirModalAjout(): void {
    this.modeEdition = false;
    this.nouveauUser = new User();
    this.modalOuvert = true;
    this.effacerMessages();
  }

  // Ouvrir modal pour modification
  ouvrirModalModification(user: User): void {
    this.modeEdition = true;
    this.userEnEdition = { ...user };
    this.modalOuvert = true;
    this.effacerMessages();
  }

  // Fermer modal
  fermerModal(): void {
    this.modalOuvert = false;
    this.modeEdition = false;
    this.nouveauUser = new User();
    this.userEnEdition = new User();
    this.effacerMessages();
  }
  toggleActif(user: User): void {
    if (user.id) {
      this.loading = true;
      this.userService.toggleActif(user.id).subscribe({
        next: () => {
          user.actif = !user.actif;
          this.loading = false;
        },
        error: (error) => {
          console.error('Erreur lors du changement de statut actif:', error);
          this.messageErreur = 'Erreur lors du changement de statut actif';
          this.loading = false;
          setTimeout(() => this.messageErreur = '', 3000);
        }
      });
    }
  }
}
