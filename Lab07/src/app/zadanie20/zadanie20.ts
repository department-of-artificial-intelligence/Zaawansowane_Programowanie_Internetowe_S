import { Component, computed, inject, signal } from '@angular/core';
import { type Contact, Zadanie20Contacts } from '../services/zadanie20-contacts';
import { Zadanie20List } from './zadanie20-list/zadanie20-list';
import { Zadanie20Details } from './zadanie20-details/zadanie20-details';

@Component({
  selector: 'app-zadanie20',
  imports: [Zadanie20List, Zadanie20Details],
  templateUrl: './zadanie20.html',
  styleUrl: './zadanie20.css',
})
export class Zadanie20 {
  private readonly contactsService = inject(Zadanie20Contacts);

  protected readonly selectedContactId = signal<number | null>(null);

  protected readonly selectedContact = computed(() => {
    const id = this.selectedContactId();
    return id !== null
      ? this.contactsService.contacts().find((c) => c.id === id)
      : undefined;
  });

  protected onSelectContact(contact: Contact): void {
    this.selectedContactId.set(contact.id);
  }
}
