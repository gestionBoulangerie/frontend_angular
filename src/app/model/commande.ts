// models/commande.ts
export interface LigneCommandePayload {
  type_ligne: 'produit_individuel' | 'pack';
  produit_id?: number;
  pack_id?: number;
  quantite: number;
}

export interface CommandePayload {
  mode_paiement: 'especes' | 'carte_bancaire' | 'cheque';
  adresse_livraison: string;
  commentaire?: string;
  lignes: LigneCommandePayload[];
}

export interface LignePanier {
  type_ligne: 'produit_individuel' | 'pack';
  produit_id?: number;
  pack_id?: number;
  quantite: number;
}


export interface LigneCommande {
  id: number;
  type_ligne: 'produit_individuel' | 'pack';
  quantite: number;
  prix_unitaire: number;
  sous_total: number;
  produit?: {
    id: number;
    nom: string;
    stock: number;
    prix: number;
  };
  pack?: {
    id: number;
    nom: string;
    prix: number;
  };
}

export interface Livraison {
  id: number;
  date_prevue: string;
  statut: string;
}

export interface Client {
  id: number;
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  adresse: string;
}

export interface Commande {
  id: number;
  numero: string;
  client: Client;
  statut: string;
  mode_paiement: 'especes' | 'carte_bancaire' | 'cheque';
  adresse_livraison: string;
  commentaire?: string;
  montant_total: number;
  created_at: string;
  updated_at: string;
  ligneCommandes: LigneCommande[];
  livraison?: Livraison;
}

// Types bruts venant du backend (snake_case)
export interface RawLigneCommande {
  id: number;
  type_ligne: 'produit_individuel' | 'pack';
  quantite: number;
  prix_unitaire: string;
  sous_total: string;
  produit?: {
    id: number;
    nom: string;
    stock: number;
    prix: string;
  };
  pack?: {
    id: number;
    nom: string;
    prix: string;
  };
}

export interface RawLivraison {
  id: number;
  date_prevue: string;
  statut: string;
}

export interface RawClient {
  id: number;
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  adresse: string;
}

export interface RawCommande {
  id: number;
  numero: string;
  client: Client;
  statut: string;
  mode_paiement: string;
  adresse_livraison: string;
  commentaire?: string;
  montant_total: string;
  created_at: string;
  updated_at: string;
  ligne_commandes: RawLigneCommande[];
  livraison?: Livraison | null;
}
