// src/app/service/statistique.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class StatistiqueService {
  private apiUrl = 'http://127.0.0.1:8000/api/statistiques';

  constructor(private http: HttpClient, private auth: AuthService) {}

  // Dashboard global
  getDashboard(): Observable<any> {
    return this.http.get(`${this.apiUrl}/dashboard`, { headers: this.auth.getHeaders() });
  }

  // Ventes par mois
  getVentesParMois(annee: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/ventes-par-mois?annee=${annee}`, { headers: this.auth.getHeaders() });
  }

  // Produits les plus vendus
  getProduitsPlusVendus(limite: number = 10): Observable<any> {
    return this.http.get(`${this.apiUrl}/produits-plus-vendus?limite=${limite}`, { headers: this.auth.getHeaders() });
  }

  // Commandes par statut
  getCommandesParStatut(): Observable<any> {
    return this.http.get(`${this.apiUrl}/commandes-par-statut`, { headers: this.auth.getHeaders() });
  }

  // Evolution du chiffre d'affaires
  getEvolutionCA(periode: number = 30): Observable<any> {
    return this.http.get(`${this.apiUrl}/evolution-ca?periode=${periode}`, { headers: this.auth.getHeaders() });
  }

  // Clients les plus actifs
  getClientsActifs(limite: number = 10): Observable<any> {
    return this.http.get(`${this.apiUrl}/clients-actifs?limite=${limite}`, { headers: this.auth.getHeaders() });
  }

  // Etat des stocks
  getStocksProduits(): Observable<any> {
    return this.http.get(`${this.apiUrl}/stocks`, { headers: this.auth.getHeaders() });
  }
}
