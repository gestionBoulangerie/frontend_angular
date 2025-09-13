// src/app/model/user.ts
export class User {
  id?: number;
  nom!: string;
  prenom!: string;
  email!: string;
  telephone!: string;
  adresse!: string;
  poste!: string;
  password!: string ;
  role!: 'administrateur' | 'employe' | 'client';
  actif?: boolean;
}
