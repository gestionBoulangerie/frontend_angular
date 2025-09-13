export interface TokenResponse {
  access_token: string;
  token_type: string;
  user: User;   // ✅ important
}
export interface User {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  role: 'administrateur' | 'employe' | 'client';
  telephone?: string;
  adresse?: string;
  actif?: boolean;
}
