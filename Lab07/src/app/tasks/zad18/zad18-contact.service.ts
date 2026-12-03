import { computed, Injectable, signal } from '@angular/core';
import { Category, Contact, createGuid, Email } from './zad18-models';

// zadanie18
@Injectable({
  providedIn: 'root'
})
export class Zad18ContactService {
  readonly categories: Category[] = [
    { id: '1', name: 'Prywatne' },
    { id: '2', name: 'Służbowe' }
  ];

  private contactsCollection = signal<Contact[]>([
    new Contact(
      createGuid(),
      'Ala',
      'Kot',
      'Female',
      [new Email('ala.kot@przyklad.pl', this.categories[0])],
      23
    ),
    new Contact(
      createGuid(),
      'Tomasz',
      'Nowak',
      'Male',
      [new Email('tomasz.nowak@przyklad.pl', this.categories[1])],
      34
    ),
    new Contact(
      createGuid(),
      'Cezary',
      'Adamski',
      'Male',
      [new Email('cezary.adamski@przyklad.pl', this.categories[0])],
      45
    )
  ]);

  private searchTerm = signal('');

  readonly contacts = computed(() =>
    this.contactsCollection().filter(c =>
      c.lastName.toLowerCase().includes(this.searchTerm().toLowerCase())
    )
  );

  readonly numberOfContacts = computed(() => this.contacts().length);

  filterContactsByLastName(str: string): void {
    this.searchTerm.set(str);
  }

  addContact(contact: Contact): void {
    this.contactsCollection.update(list => [...list, contact]);
  }

  updateContact(updatedContact: Contact): void {
    this.contactsCollection.update(list =>
      list.map(c => (c.id === updatedContact.id ? updatedContact : c))
    );
  }

  deleteContact(id: string): void {
    this.contactsCollection.update(list => list.filter(c => c.id !== id));
  }
}