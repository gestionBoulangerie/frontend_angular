import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';
import { Produit } from '../model/produit';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  private URL = "http://127.0.0.1:8000/api/produits";

  constructor(
    private httpClient: HttpClient,
    private auth: AuthService
  ) { }

  getAll(): Observable<Produit[]> {
    return this.httpClient.get<Produit[]>(this.URL, {
      headers: this.auth.getHeaders()
    });
  }


  getProduitsPublic(): Observable<Produit[]> {
    return this.httpClient.get<Produit[]>("http://127.0.0.1:8000/api/produits-public");

    
  }


  getById(id: number): Observable<Produit> {
    return this.httpClient.get<Produit>(`${this.URL}/${id}`, {
      headers: this.auth.getHeaders()
    });
  }

  // ✅ Ajouter un produit avec gestion des allergènes JSON
addProduit(produit: Produit, fichier?: File): Observable<Produit> {
  const formData = new FormData();

  formData.append('nom', produit.nom);
  formData.append('description', produit.description || '');
  formData.append('prix', produit.prix.toString());
  formData.append('stock', produit.stock.toString());
  formData.append('categorie_id', produit.categorie_id.toString());
  formData.append('disponible', produit.disponible ? '1' : '0');

  // Envoi des allergènes comme tableau
  if (produit.allergenes && Array.isArray(produit.allergenes)) {
    produit.allergenes.forEach((a, i) => {
      formData.append(`allergenes[${i}]`, a);
    });
  }

  if (fichier) {
    formData.append('photo', fichier, fichier.name);
  }

  return this.httpClient.post<Produit>(this.URL, formData, {
    headers: this.auth.getHeaders() // pas de Content-Type, Angular gère le multipart
  });
}
  // ✅ Mise à jour produit avec gestion JSON et fichier
// ✅ Mise à jour produit avec même logique que addProduit
updateProduit(id: number, produit: Produit, fichier?: File): Observable<Produit> {
  const formData = new FormData();

  formData.append('nom', produit.nom);
  formData.append('description', produit.description || '');
  formData.append('prix', produit.prix.toString());
  formData.append('stock', produit.stock.toString());
  formData.append('categorie_id', produit.categorie_id.toString());
  formData.append('disponible', produit.disponible ? '1' : '0');

  // Envoi des allergènes comme tableau (comme addProduit)
  if (produit.allergenes && Array.isArray(produit.allergenes)) {
    produit.allergenes.forEach((a, i) => {
      formData.append(`allergenes[${i}]`, a);
    });
  }

  // Gestion du fichier photo
  if (fichier) {
    formData.append('photo', fichier, fichier.name);
  }

  // Simulation PUT via _method (Laravel accepte formData)
  formData.append('_method', 'PUT');

  return this.httpClient.post<Produit>(`${this.URL}/${id}`, formData, {
    headers: this.auth.getHeaders() // Angular gère automatiquement Content-Type multipart/form-data
  });
}


  deleteProduit(id: number): Observable<any> {
    return this.httpClient.delete(`${this.URL}/${id}`, {
      headers: this.auth.getHeaders()
    });
  }

  searchByName(nom: string): Observable<Produit[]> {
    return this.httpClient.get<Produit[]>(`${this.URL}/search?nom=${nom}`, {
      headers: this.auth.getHeaders()
    });
  }
}
