import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../contact';
import { Contact } from '../contact.interface';
import { StatsContactsComponent } from '../stats-contacts/stats-contacts';
import { Survol } from '../survol'; 
import { HighlightDirective } from '../highlight';
import { InitialesPipe } from '../initiales-pipe';
import { MentionPipe } from '../mention-pipe';

@Component({
  selector: 'app-liste-contacts',
  standalone: true,
  imports: [
    CommonModule, 
    StatsContactsComponent,
    Survol, 
    HighlightDirective, 
    InitialesPipe, 
    MentionPipe
  ], 
  templateUrl: './liste-contacts.html',
})
export class ListeContactsComponent implements OnInit {
  contacts: Contact[] = [];
  filtreActif: boolean | null = null;
  today: Date = new Date();

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.contacts = this.contactService.getAll();
  }

  get contactsFiltres(): Contact[] {
    if (this.filtreActif === null) return this.contacts;
    return this.contacts.filter(c => c.actif === this.filtreActif);
  }

  supprimer(email: string): void {
    this.contactService.supprimer(email);
    this.contacts = this.contactService.getAll();
  }

  toggleActif(email: string): void {
    this.contactService.toggleActif(email);
    this.contacts = this.contactService.getAll();
  }
}