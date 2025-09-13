import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RawCommande } from '../model/commande';
import { AuthService } from './auth.service';

export interface Livraison {
  id: number;
  commande_id: number;
  statut: 'planifiee' | 'en_cours' | 'livree' | 'echec';
  livreur?: string;
  commentaire?: string;
  date_prevue?: string;
  date_livraison?: string;
  commande?: RawCommande; // Inclut commande + client
}

@Injectable({
  providedIn: 'root'
})
export class LivraisonService {
  private apiUrl = 'http://127.0.0.1:8000/api/livraisons';

  constructor(private http: HttpClient,
              private auth: AuthService
  ) {}

  // 📌 Récupérer toutes les livraisons (optionnel: filtrer par statut)
  getLivraisons(statut?: string): Observable<Livraison[]> {
    let url = this.apiUrl;
    if (statut) {
      url += `?statut=${statut}`;
    }
    return this.http.get<Livraison[]>(url);
  }

  // 📌 Raccourci explicite pour tout récupérer
getAll(): Observable<Livraison[]> {
  return this.http.get<Livraison[]>(this.apiUrl, { headers: this.auth.getHeaders() });
}

  // 📌 Récupérer une livraison par ID
  getLivraison(id: number): Observable<Livraison> {
    return this.http.get<Livraison>(`${this.apiUrl}/${id}`);
  }

  // 📌 Mettre à jour le statut d’une livraison
  updateStatut(
    id: number,
    data: { statut: string; livreur?: string; commentaire?: string }
  ): Observable<Livraison> {
    return this.http.put<Livraison>(`${this.apiUrl}/${id}/statut`, data,{ headers: this.auth.getHeaders() });
  }

  // 📌 Planifier une livraison
  planifier(
    id: number,
    data: { date_prevue: string; livreur?: string }
  ): Observable<Livraison> {
    return this.http.put<Livraison>(`${this.apiUrl}/${id}/planifier`, data, { headers: this.auth.getHeaders() });
  }

  // 📌 Récupérer toutes les livraisons en cours
  getEnCours(): Observable<Livraison[]> {
    return this.http.get<Livraison[]>(`${this.apiUrl}/en-cours`);
  }
}
