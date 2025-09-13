// src/app/model/promotion.ts
import { Produit } from './produit';

export interface Promotion {
  id: number;
  nom: string;
  description?: string;
  type_reduction: 'pourcentage' | 'montant_fixe';
  valeur_reduction: number;
  date_debut: string;  // ISO string (YYYY-MM-DD)
  date_fin: string;
  conditions?: string;
  actif: boolean;
  produits: Produit[];
}
interface PromotionPayload {
  nom: string;
  description?: string;
  type_reduction: 'pourcentage' | 'montant_fixe';
  valeur_reduction: number;
  date_debut: string;
  date_fin: string;
  conditions?: string;
  actif: boolean;
  produits: number[];  // <-- juste les IDs
}
