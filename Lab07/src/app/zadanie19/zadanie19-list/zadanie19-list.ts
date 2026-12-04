import { Component, inject, input, output } from '@angular/core';
import { type Contact, Zadanie19Contacts } from '../../services/zadanie19-contacts';

@Component({
  selector: 'app-zadanie19-list',
  imports: [],
  templateUrl: './zadanie19-list.html',
  styleUrl: './zadanie19-list.css',
})
export class Zadanie19List {
  protected readonly contactsService = inject(Zadanie19Contacts);

  selectedContactId = input<number | null>(null);
  selectContact = output<Contact>();

  protected onSelect(contact: Contact): void {
    this.selectContact.emit(contact);
  }
}
