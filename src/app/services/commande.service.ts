import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Commande, CommandePayload, RawCommande } from '../model/commande';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CommandeService {
  private apiUrl = 'http://127.0.0.1:8000/api/commandes';

  constructor(
    private http: HttpClient,
    private auth: AuthService
  ) {}

  /** Transforme la réponse du backend (snake_case -> camelCase) */
private mapCommande(data: RawCommande): Commande {
  return {
    id: data.id,
    numero: data.numero,
    client: data.client,
    statut: data.statut as Commande['statut'],
    mode_paiement: data.mode_paiement as Commande['mode_paiement'],
    adresse_livraison: data.adresse_livraison,
    commentaire: data.commentaire,
    montant_total: Number(data.montant_total),
    created_at: data.created_at,
    updated_at: data.updated_at,
    ligneCommandes: data.ligne_commandes.map(lc => ({
      id: lc.id,
      type_ligne: lc.type_ligne,
      quantite: lc.quantite,
      prix_unitaire: Number(lc.prix_unitaire),
      sous_total: Number(lc.sous_total),
      produit: lc.produit
        ? {
            id: lc.produit.id,
            nom: lc.produit.nom,
            stock: lc.produit.stock,
            prix: Number(lc.produit.prix),
          }
        : undefined,
      pack: lc.pack
        ? {
            id: lc.pack.id,
            nom: lc.pack.nom,
            prix: Number(lc.pack.prix),
          }
        : undefined,
    })),
    livraison: data.livraison
      ? {
          id: data.livraison.id,
          date_prevue: data.livraison.date_prevue,
          statut: data.livraison.statut,
        }
      : undefined,
  };
}


  passerCommande(payload: CommandePayload): Observable<Commande> {
    return this.http.post<any>(this.apiUrl, payload, {
      headers: this.auth.getHeaders()
    }).pipe(map((res) => this.mapCommande(res)));
  }

  getAll(params: any = {}): Observable<Commande[]> {
    return this.http.get<any[]>(this.apiUrl, {
      headers: this.auth.getHeaders(),
      params
    }).pipe(map((list) => list.map((item) => this.mapCommande(item))));
  }

  getById(id: number): Observable<Commande> {
    return this.http.get<any>(`${this.apiUrl}/${id}`, {
      headers: this.auth.getHeaders()
    }).pipe(map((res) => this.mapCommande(res)));
  }

  updateStatut(id: number, statut: string): Observable<Commande> {
    return this.http.put<any>(`${this.apiUrl}/${id}/statut`, { statut }, {
      headers: this.auth.getHeaders()
    }).pipe(map((res) => this.mapCommande(res)));
  }

  annuler(id: number): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${this.apiUrl}/${id}/annuler`, {}, {
      headers: this.auth.getHeaders()
    });
  }

mesCommandes(): Observable<Commande[]> {
  return this.http.get<any[]>(`${this.apiUrl.replace('/commandes', '')}/mes-commandes`, {
    headers: this.auth.getHeaders()
  }).pipe(map((list) => list.map((item) => this.mapCommande(item))));
}

}
