import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-formulaire-contact',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './formulaire-contact.html',
})
export class FormulaireContactComponent {
  @Output() contactAjoute = new EventEmitter<Contact>();

  nouveauContact: Contact = {
    nom: '',
    email: '',
    actif: true,
    score: 10,
    role: 'guest'
  };

  onSubmit(): void {
    if (!this.nouveauContact.nom || !this.nouveauContact.email) {
      alert('Veuillez remplir le nom et l\'email.');
      return;
    }

    this.contactAjoute.emit({ ...this.nouveauContact });

    this.nouveauContact = {
      nom: '',
      email: '',
      actif: true,
      score: 10,
      role: 'guest'
    };
  }
}