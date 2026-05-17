import { Component , OnInit} from '@angular/core';
import { Contact } from './contact.interface';
import { ContactService } from './contact';
import {ListeContactsComponent } from './liste-contacts/liste-contacts';
import { StatsContactsComponent } from './stats-contacts/stats-contacts';
import { FormulaireContactComponent } from './formulaire-contact/formulaire-contact';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListeContactsComponent,ListeContactsComponent,StatsContactsComponent,FormulaireContactComponent],
  template: `
    <div style="max-width: 1200px; margin: 0 auto; padding: 20px; font-family: Arial, sans-serif;">
      
      <h1 style="text-align: center; color: #2C3E50; border-bottom: 2px solid #eee; padding-bottom: 10px;">
        📈 Gestionnaire de Contacts Angular 20
      </h1>
      
      <div style="display: flex; gap: 30px; margin-top: 20px; flex-wrap: wrap;">
        
        <div style="flex: 1; min-width: 350px;">
          <app-stats-contacts></app-stats-contacts>
          
          <div style="margin-top: 20px; padding: 15px; border: 1px dashed #ccc; text-align: center; color: gray;">
            <app-formulaire-contact (contactAjoute)="onContactAjoute($event)"></app-formulaire-contact>
          </div>
        </div>
        
        <div style="flex: 2; min-width: 500px;">
          <app-liste-contacts></app-liste-contacts>
        </div>

      </div>
    </div>
  `
})
export class App implements OnInit {
  
  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    console.log('App initialisée. Contacts présents :', this.contactService.getAll().length);
  }

  onContactAjoute(contact: Contact): void {
    this.contactService.ajouter(contact);
  }
}
