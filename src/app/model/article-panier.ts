import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface ArticlePanier {
  produit: any; // Votre modèle Produit
  quantite: number;
  prixUnitaire: number;
  sousTotal: number;
}

@Injectable({
  providedIn: 'root'
})
export class PanierService {
  private articlesSubject = new BehaviorSubject<ArticlePanier[]>([]);
  private totalSubject = new BehaviorSubject<number>(0);

  // Observables publics
  articles$ = this.articlesSubject.asObservable();
  total$ = this.totalSubject.asObservable();

  constructor() {
    // Charger le panier depuis le localStorage au démarrage
    this.chargerPanier();
  }

  // Ajouter un produit au panier
  ajouterProduit(produit: any, quantite: number = 1): void {
    const articlesActuels = this.articlesSubject.value;
    const articleExistant = articlesActuels.find(a => a.produit.id === produit.id);

    if (articleExistant) {
      // Augmenter la quantité si le produit existe déjà
      articleExistant.quantite += quantite;
      articleExistant.sousTotal = articleExistant.quantite * articleExistant.prixUnitaire;
    } else {
      // Ajouter un nouvel article
      const nouvelArticle: ArticlePanier = {
        produit: produit,
        quantite: quantite,
        prixUnitaire: produit.prix,
        sousTotal: quantite * produit.prix
      };
      articlesActuels.push(nouvelArticle);
    }

    this.mettreAJourPanier(articlesActuels);
  }

  // Retirer un produit du panier
  retirerProduit(produitId: number): void {
    const articlesActuels = this.articlesSubject.value;
    const nouveauxArticles = articlesActuels.filter(a => a.produit.id !== produitId);
    this.mettreAJourPanier(nouveauxArticles);
  }

  // Modifier la quantité d'un article
  modifierQuantite(produitId: number, nouvelleQuantite: number): void {
    const articlesActuels = this.articlesSubject.value;
    const article = articlesActuels.find(a => a.produit.id === produitId);

    if (article) {
      if (nouvelleQuantite <= 0) {
        this.retirerProduit(produitId);
      } else {
        article.quantite = nouvelleQuantite;
        article.sousTotal = article.quantite * article.prixUnitaire;
        this.mettreAJourPanier(articlesActuels);
      }
    }
  }

  // Vider le panier
  viderPanier(): void {
    this.mettreAJourPanier([]);
  }

  // Obtenir le nombre total d'articles
  getNombreArticles(): number {
    return this.articlesSubject.value.reduce((total, article) => total + article.quantite, 0);
  }

  // Vérifier si un produit est dans le panier
  estDansLePanier(produitId: number): boolean {
    return this.articlesSubject.value.some(a => a.produit.id === produitId);
  }

  // Obtenir la quantité d'un produit dans le panier
  getQuantiteProduit(produitId: number): number {
    const article = this.articlesSubject.value.find(a => a.produit.id === produitId);
    return article ? article.quantite : 0;
  }

  // Méthodes privées
  private mettreAJourPanier(articles: ArticlePanier[]): void {
    this.articlesSubject.next(articles);
    this.calculerTotal(articles);
    this.sauvegarderPanier(articles);
  }

  private calculerTotal(articles: ArticlePanier[]): void {
    const total = articles.reduce((sum, article) => sum + article.sousTotal, 0);
    this.totalSubject.next(total);
  }

  private sauvegarderPanier(articles: ArticlePanier[]): void {
    localStorage.setItem('panier', JSON.stringify(articles));
  }

  private chargerPanier(): void {
    const panierSauvegarde = localStorage.getItem('panier');
    if (panierSauvegarde) {
      try {
        const articles = JSON.parse(panierSauvegarde);
        this.mettreAJourPanier(articles);
      } catch (e) {
        console.error('Erreur lors du chargement du panier', e);
        this.viderPanier();
      }
    }
  }

  // Pour la commande - obtenir les données du panier
  obtenirDonneesPourCommande() {
    return {
      articles: this.articlesSubject.value,
      total: this.totalSubject.value,
      nombreArticles: this.getNombreArticles()
    };
  }
}