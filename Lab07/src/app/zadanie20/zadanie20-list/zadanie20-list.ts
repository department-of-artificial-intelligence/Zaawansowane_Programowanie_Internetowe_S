import { Component, inject, input, output } from '@angular/core';
import { type Contact, Zadanie20Contacts } from '../../services/zadanie20-contacts';

@Component({
  selector: 'app-zadanie20-list',
  imports: [],
  templateUrl: './zadanie20-list.html',
  styleUrl: './zadanie20-list.css',
})
export class Zadanie20List {
  protected readonly contactsService = inject(Zadanie20Contacts);

  selectedContactId = input<number | null>(null);
  selectContact = output<Contact>();

  protected onSelect(contact: Contact): void {
    this.selectContact.emit(contact);
  }
}
