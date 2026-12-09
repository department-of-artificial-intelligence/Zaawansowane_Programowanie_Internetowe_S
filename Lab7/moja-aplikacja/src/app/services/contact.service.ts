import { computed, Service, signal } from '@angular/core';
import { Contact } from '../Model/contact';
import { Email } from '../Model/email';
import { createGuid, Guid } from '../Model/guid';

@Service()
export class ContactService {

  private contactsCollection = signal<Contact[]>([]);

  private searchTerm = signal("");

  private ratingsCollection = signal<Record<Guid, number>>({});

  contacts = computed(() =>
    this.contactsCollection().filter(c =>
      c.lastName.includes(this.searchTerm())));

  numberOfContacts = computed(() => this.contacts().length);

  load(): void {
    this.contactsCollection.set([
      new Contact(
        createGuid(),
        "Ala",
        "Kot",
        "Female",
        [new Email(
          "ala.kot@przyklad.pl",
          {id: createGuid(), name: "Prywatne"}
        )],
        23),
      new Contact(
        createGuid(),
        "Tomasz",
        "Nowak",
        "Male",
        [new Email(
          "tomasz.nowak@przyklad.pl",
          {id: createGuid(), name: "Prywatne"}
        )],
        34),
      new Contact(
        createGuid(),
        "Cezary",
        "Adamski",
        "Male",
        [new Email(
          "cezary.adamski@przyklad.pl",
          {id: createGuid(), name: "Prywatne"}
        )],
        45)
    ]);
  }

  filterContactsByLastName(str: string) {
    this.searchTerm.set(str);
  }

  addContact(contact: Contact): void {
    this.contactsCollection.update(list => [...list, contact]);
  }

  updateContact(contact: Contact): void {
    this.contactsCollection.update(list =>
      list.map(c => c.id === contact.id ? contact : c));
  }

  removeContact(id: Guid): void {
    this.contactsCollection.update(list => list.filter(c => c.id !== id));
  }

  findById(id: Guid): Contact | undefined {
    return this.contactsCollection().find(contact => contact.id === id);
  }

  ratingOf(id: Guid): number {
    return this.ratingsCollection()[id] ?? 0;
  }

  rate(id: Guid, value: number): void {
    this.ratingsCollection.update(ratings => ({ ...ratings, [id]: value }));
  }
}
