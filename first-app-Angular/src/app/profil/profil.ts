import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  imports: [],
  templateUrl: './profil.html',
  styleUrl: './profil.css',
})
export class Profil {
  nom: string = 'houban';
  prenom: string = 'lahcen';
  email: string = 'lahcen.houban@email.com';
  niveau: string = '1er annee cycle d\'ingenieur';
}
