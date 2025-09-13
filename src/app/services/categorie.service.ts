import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';
import { Categorie } from '../model/categorie';

@Injectable({
  providedIn: 'root'
})
export class CategorieService {
  URL = "http://127.0.0.1:8000/api/categories";

  constructor(
    private httpClient: HttpClient,
    private auth: AuthService
  ) { }

  /**
   * Récupérer toutes les catégories
   */
  getAll(){
    return this.httpClient.get<Categorie[]>(this.URL, {
      headers: this.auth.getHeaders()
    });
  }

  /**
   * Récupérer une catégorie par ID
   */
  getById(id: number): Observable<Categorie> {
    return this.httpClient.get<Categorie>(`${this.URL}/${id}`, {
      headers: this.auth.getHeaders()
    });
  }

  /**
   * Ajouter une nouvelle catégorie
   */
  addCategrie(categorie: Categorie): Observable<Categorie> {
    return this.httpClient.post<Categorie>(this.URL, categorie, {
      headers: this.auth.getHeaders()
    });
  }

  /**
   * Mettre à jour une catégorie existante
   */
  updateCategorie(id: number, categorie: Categorie): Observable<Categorie> {
    return this.httpClient.put<Categorie>(`${this.URL}/${id}`, categorie, {
      headers: this.auth.getHeaders()
    });
  }

  /**
   * Supprimer une catégorie
   */
  deleteCategorie(id: number): Observable<any> {
    return this.httpClient.delete(`${this.URL}/${id}`, {
      headers: this.auth.getHeaders()
    });
  }

  /**
   * Rechercher des catégories par nom
   */
  searchByName(nom: string): Observable<Categorie[]> {
    return this.httpClient.get<Categorie[]>(`${this.URL}/search?nom=${nom}`, {
      headers: this.auth.getHeaders()
    });
  }
}