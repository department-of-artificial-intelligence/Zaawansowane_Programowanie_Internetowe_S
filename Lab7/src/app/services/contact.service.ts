import { computed, Service, signal } from '@angular/core';
import { CATEGORIES } from '../model/category';
import { Contact } from '../model/contact';
import { Email } from '../model/email';
import { createGuid, Guid } from '../model/guid';

function sampleContacts(): Contact[] {
  return [
    new Contact(createGuid(), 'Ala', 'Kot', 'Female',
      [new Email('ala.kot@przyklad.pl', CATEGORIES[0])], 23),
    new Contact(createGuid(), 'Tomasz', 'Nowak', 'Male',
      [new Email('tomasz.nowak@przyklad.pl', CATEGORIES[1])], 34),
    new Contact(createGuid(), 'Cezary', 'Adamski', 'Male',
      [new Email('cezary.adamski@przyklad.pl', CATEGORIES[0])], 45),
  ];
}

@Service()
export class ContactService {
  private contactsCollection = signal<Contact[]>([]);
  private searchTerm = signal('');

  // Zadanie 24: informacja, czy dane zostały już wczytane
  private loaded = signal(false);
  isLoaded = this.loaded.asReadonly();

  // Zadanie 19: oceny kontaktów przechowywane w usłudze, razem z kolekcją kontaktów
  private ratings = signal<ReadonlyMap<Guid, number>>(new Map());

  contacts = computed(() =>
    this.contactsCollection().filter(c => c.lastName.includes(this.searchTerm())));
  numberOfContacts = computed(() => this.contacts().length);

  // Zadanie 24: dane ustawiane dopiero wtedy, gdy "przyjdą" (wywołuje ContactsList po 1 s)
  loadContacts(): void {
    if (!this.loaded()) {
      this.contactsCollection.set(sampleContacts());
      this.loaded.set(true);
    }
  }

  filterContactsByLastName(str: string) {
    this.searchTerm.set(str);
  }

  addContact(contact: Contact): void {
    this.contactsCollection.update(list => [...list, contact]);
  }

  // Zadanie 18: modyfikacja kontaktu (zastępujemy obiekt o tym samym id - nowa tablica)
  updateContact(contact: Contact): void {
    this.contactsCollection.update(list =>
      list.map(c => (c.id === contact.id ? contact : c)));
  }

  // Zadanie 18: usuwanie kontaktu razem z jego oceną
  removeContact(id: Guid): void {
    this.contactsCollection.update(list => list.filter(c => c.id !== id));
    this.ratings.update(map => {
      const copy = new Map(map);
      copy.delete(id);
      return copy;
    });
  }

  findById(id: Guid): Contact | undefined {
    return this.contactsCollection().find(contact => contact.id === id);
  }

  // Zadanie 19
  ratingOf(id: Guid): number {
    return this.ratings().get(id) ?? 0;
  }

  rate(id: Guid, value: number): void {
    this.ratings.update(map => new Map(map).set(id, value));
  }
}
