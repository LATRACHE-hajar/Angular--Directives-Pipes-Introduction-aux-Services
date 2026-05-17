import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../contact';

@Component({
  selector: 'app-stats-contacts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats-contacts.html', 
})
export class StatsContactsComponent implements OnInit {
  
  constructor(private contactService: ContactService) {}

  ngOnInit(): void {}

  get contacts() {
    return this.contactService.getAll();
  }

  get totalActifs(): number {
    return this.contactService.getActifs().length;
  }

  get tauxActivite(): number {
    if (this.contacts.length === 0) return 0;
    return Math.round((this.totalActifs / this.contacts.length) * 100);
  }

  get scoreMoyen(): number {
    return this.contactService.getScoreMoyen();
  }

  get couleurBarre(): string {
    if (this.tauxActivite >= 70) return '#4CAF50';
    if (this.tauxActivite >= 40) return '#FF9800';
    return '#F44336';
  }
}