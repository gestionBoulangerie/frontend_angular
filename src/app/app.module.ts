import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'; // AJOUTÉ

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CategoriesComponent } from './categories/categories.component';
import { ProduitComponent } from './produit/produit.component';
import { RouterModule } from '@angular/router';
import { PackComponent } from './pack/pack.component';
import { PromotionComponent } from './promotion/promotion.component';
import { ProduitsListeComponent } from './produits-liste/produits-liste.component';
import { CommandeComponent } from './commande/commande.component';
import { PanierComponent } from './panier/panier.component';
import { UsersComponent } from './users/users.component';
import { LivraisonsComponent } from './livraisons/livraisons.component';
import { MycommandesComponent } from './mycommandes/mycommandes.component';
import { AccueilComponent } from './accueil/accueil.component';
import { NotfoundComponent } from './notfound/notfound.component';
import { AdministrationComponent } from './administration/administration.component';
import { PacksListeComponent } from './packs-liste/packs-liste.component';
import { ChatComponent } from './chat/chat.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    CategoriesComponent,
    ProduitComponent,
    PackComponent,
    PromotionComponent,
    ProduitsListeComponent,
    CommandeComponent,
    PanierComponent,
    UsersComponent,
    LivraisonsComponent,
    MycommandesComponent,
    AccueilComponent,
    NotfoundComponent,
    AdministrationComponent,
    PacksListeComponent,
    ChatComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule, // AJOUTÉ - Important pour Angular Material
    HttpClientModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }