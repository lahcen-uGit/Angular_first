import { Component } from '@angular/core';
import { SalutationComponent } from './salutation/salutation';
import { Profil } from './profil/profil';
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [Profil, SalutationComponent]
})
export class App {
        titre = 'Mon Application Angular 20';
        description = 'Ma première application Angular !';
        annee = 2025;
        version = 'Angular v20';
        prenom: string = 'lahcen';
        noteMax: number = 20;
        estEtudiant: boolean = true;
}
