import { Produit } from './produit';

export interface DetailPack {
  id?: number;
  pack_id?: number;
  produit_id: number;
  quantite: number;
  prix_reference: number; // converti depuis string
  produit?: Produit;
}

export interface Pack {
  id?: number;
  nom: string;
  description?: string;
  prix: number;       // converti depuis string
  reduction?: number; // converti depuis string
  actif?: boolean;
  economie?: number;
  detailPacks?: DetailPack[];
}
