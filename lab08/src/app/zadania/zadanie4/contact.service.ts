import { computed, Service, signal } from '@angular/core';
import { Category, Contact, Email, Guid } from './model/contact';

@Service()
export class ContactService {
  // stałe id – takie same na serwerze (SSR) i w przeglądarce
  readonly categories: Category[] = [
    { id: 'prywatne', name: 'Prywatne' },
    { id: 'sluzbowe', name: 'Służbowe' },
  ];

  private readonly contactsCollection = signal<Contact[]>([
    new Contact('c1', 'Ala', 'Kot', 'Female', [new Email('ala.kot@przyklad.pl', this.categories[0])], 23, 5),
    new Contact('c2', 'Tomasz', 'Nowak', 'Male', [new Email('tomasz.nowak@przyklad.pl', this.categories[0])], 34, 3),
    new Contact('c3', 'Cezary', 'Adamski', 'Male', [new Email('cezary.adamski@przyklad.pl', this.categories[1])], 45),
  ]);

  private readonly searchTerm = signal('');

  readonly contacts = computed(() => {
    const term = this.searchTerm().toLowerCase();
    return this.contactsCollection().filter(c => c.lastName.toLowerCase().includes(term));
  });

  readonly numberOfContacts = computed(() => this.contacts().length);

  filterContactsByLastName(str: string) {
    this.searchTerm.set(str);
  }

  findById(id: Guid): Contact | undefined {
    return this.contactsCollection().find(c => c.id === id);
  }

  addContact(contact: Contact) {
    this.contactsCollection.update(list => [...list, contact]);
  }

  // zadanie 18 (lab07) – modyfikacja kontaktu (podmiana obiektu o tym samym id)
  updateContact(contact: Contact) {
    this.contactsCollection.update(list => list.map(c => (c.id === contact.id ? contact : c)));
  }

  // zadanie 18 (lab07) – usuwanie kontaktu
  removeContact(id: Guid) {
    this.contactsCollection.update(list => list.filter(c => c.id !== id));
  }

  // zadanie 19 – ocena przechowywana w usłudze razem z kontaktem
  setRating(id: Guid, rating: number) {
    this.contactsCollection.update(list => list.map(c => (c.id === id ? { ...c, rating } : c)));
  }
}
