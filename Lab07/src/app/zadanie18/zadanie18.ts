import { Component, computed, inject, signal } from '@angular/core';
import { type Contact, Zadanie18Contacts } from '../services/zadanie18-contacts';
import { Zadanie18List } from './zadanie18-list/zadanie18-list';
import { Zadanie18Details } from './zadanie18-details/zadanie18-details';
import { Zadanie18Form } from './zadanie18-form/zadanie18-form';
import { Zadanie18Confirm } from './zadanie18-confirm/zadanie18-confirm';

@Component({
  selector: 'app-zadanie18',
  imports: [
    Zadanie18List,
    Zadanie18Details,
    Zadanie18Form,
    Zadanie18Confirm,
  ],
  templateUrl: './zadanie18.html',
  styleUrl: './zadanie18.css',
})
export class Zadanie18 {
  private readonly contactsService = inject(Zadanie18Contacts);

  protected readonly selectedContactId = signal<number | null>(null);
  protected readonly editingContact = signal<Contact | null>(null);
  protected readonly contactToDelete = signal<Contact | null>(null);

  protected readonly selectedContact = computed(() => {
    const id = this.selectedContactId();
    return id !== null
      ? this.contactsService.contacts().find((c) => c.id === id)
      : undefined;
  });

  protected onSelectContact(contact: Contact): void {
    this.selectedContactId.set(contact.id);
  }

  protected onEditContact(contact: Contact): void {
    this.editingContact.set(contact);
  }

  protected onFormClosed(): void {
    this.editingContact.set(null);
  }

  protected onRequestDelete(contact: Contact): void {
    this.contactToDelete.set(contact);
  }

  protected onDeleteConfirmed(confirmed: boolean): void {
    const target = this.contactToDelete();
    if (confirmed && target) {
      this.contactsService.deleteContact(target.id);
      if (this.editingContact()?.id === target.id) {
        this.editingContact.set(null);
      }
    }
    this.contactToDelete.set(null);
  }
}
