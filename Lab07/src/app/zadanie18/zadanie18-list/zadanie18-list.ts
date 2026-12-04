import { Component, inject, input, output } from '@angular/core';
import { type Contact, Zadanie18Contacts } from '../../services/zadanie18-contacts';

@Component({
  selector: 'app-zadanie18-list',
  imports: [],
  templateUrl: './zadanie18-list.html',
  styleUrl: './zadanie18-list.css',
})
export class Zadanie18List {
  protected readonly contactsService = inject(Zadanie18Contacts);

  selectedContactId = input<number | null>(null);
  editingContactId = input<number | null>(null);

  selectContact = output<Contact>();
  editContact = output<Contact>();
  deleteContact = output<Contact>();

  protected onSelect(contact: Contact): void {
    this.selectContact.emit(contact);
  }

  protected onEdit(contact: Contact, event: MouseEvent): void {
    event.stopPropagation();
    this.editContact.emit(contact);
  }

  protected onDelete(contact: Contact, event: MouseEvent): void {
    event.stopPropagation();
    this.deleteContact.emit(contact);
  }
}
