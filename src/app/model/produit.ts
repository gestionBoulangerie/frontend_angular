import { Categorie } from "./categorie";
import { Promotion } from "./promotion";


export class Produit {
    id!: number;
    nom!: string;
    description?: string;
    prix!: number;
    stock!: number;
    photo?: File | string;   // peut être un fichier ou une URL
    allergenes!: string[];   // doit être un tableau
    disponible: boolean = true;
     categorie_id!: number;   // correspond au backend
    categorie?: Categorie;
    prix_promo!:number;
    promotions?: Promotion[];
}