import { Component, inject } from '@angular/core';
import { ContactService } from '../contact.service';

@Component({
  selector: 'app-search',
  template: `
    <div class="search">
      <input type="text" placeholder="Szukaj po nazwisku..." (input)="change($event)" />
      <span>Liczba wyników: {{ contactService.numberOfContacts() }}</span>
    </div>
  `,
  styles: `
    .search { display: flex; gap: 12px; align-items: center; margin-bottom: 8px; }
    input { flex: 1; border: 1px solid #888; border-radius: 4px; padding: 4px 8px; }
  `,
})
export class Search {
  protected readonly contactService = inject(ContactService);

  protected change(ev: Event) {
    this.contactService.filterContactsByLastName((ev.target as HTMLInputElement).value);
  }
}
