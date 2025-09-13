import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { CategoriesComponent } from './categories/categories.component';
import { ProduitComponent } from './produit/produit.component';
import { PackComponent } from './pack/pack.component';
import { PromotionComponent } from './promotion/promotion.component';
import { ProduitsListeComponent } from './produits-liste/produits-liste.component';
import { CommandeComponent } from './commande/commande.component';
import { UsersComponent } from './users/users.component';
import { LivraisonsComponent } from './livraisons/livraisons.component';
import { MycommandesComponent } from './mycommandes/mycommandes.component';
import { authGuard } from './guard/auth.guard';
import { AccueilComponent } from './accueil/accueil.component';
import { NotfoundComponent } from './notfound/notfound.component';
import { AdministrationComponent } from './administration/administration.component';
import { PacksListeComponent } from './packs-liste/packs-liste.component';
import { ChatComponent } from './chat/chat.component';

const routes: Routes = [
  { path: '', redirectTo: '/accueil', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },

  //  Admin uniquement
  { path: 'categories', component: CategoriesComponent, canActivate:[authGuard], data: { roles: ['administrateur'] }},
  { path: 'produits', component: ProduitComponent, canActivate:[authGuard], data: { roles: ['administrateur'] }},
  { path: 'packs', component: PackComponent, canActivate:[authGuard], data: { roles: ['administrateur'] }},
  { path: 'promotions', component: PromotionComponent, canActivate:[authGuard], data: { roles: ['administrateur'] }},
  { path: 'users', component: UsersComponent, canActivate:[authGuard], data: { roles: ['administrateur'] }},
  { path: 'admin', component: AdministrationComponent, canActivate:[authGuard], data: { roles: ['administrateur'] }},

  //  Employé et admin
  { path: 'commandes', component: CommandeComponent, canActivate:[authGuard], data: { roles: ['employe', 'administrateur'] }},
  { path: 'livraisons', component: LivraisonsComponent, canActivate:[authGuard], data: { roles: ['employe', 'administrateur'] }},


  //  Client uniquement
  { path: 'mes-commandes', component: MycommandesComponent, canActivate:[authGuard], data: { roles: ['client'] }},


  //chat pour les client et employers
  { path: 'chat', component: ChatComponent , canActivate:[authGuard], data: { roles: ['employe', 'client'] }},

  
  // Accueil (tous les connectés)
  { path: 'accueil', component: AccueilComponent },
  { path: 'produit', component: ProduitsListeComponent},
  { path: 'pack', component: PacksListeComponent},

  //  Page refus
  { path: 'notfound', component: NotfoundComponent },

  //  fallback
  { path: '**', component: NotfoundComponent }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule { }

/*
*/
