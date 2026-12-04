import { Injectable, signal } from '@angular/core';

export interface Contact {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}

@Injectable({
  providedIn: 'root',
})
export class Zadanie18Contacts {
  private readonly contactsCollection = signal<Contact[]>([
    {
      id: 1,
      firstName: 'Jan',
      lastName: 'Kowalski',
      phone: '501-234-567',
      email: 'jan.kowalski@example.com',
    },
    {
      id: 2,
      firstName: 'Anna',
      lastName: 'Nowak',
      phone: '602-345-678',
      email: 'anna.nowak@example.com',
    },
    {
      id: 3,
      firstName: 'Piotr',
      lastName: 'Zieliński',
      phone: '703-456-789',
      email: 'piotr.zielinski@example.com',
    },
  ]);

  readonly contacts = this.contactsCollection.asReadonly();

  addContact(data: Omit<Contact, 'id'>): void {
    const current = this.contactsCollection();
    const nextId =
      current.length > 0 ? Math.max(...current.map((c) => c.id)) + 1 : 1;

    const newContact: Contact = {
      id: nextId,
      ...data,
    };

    this.contactsCollection.update((list) => [...list, newContact]);
  }

  updateContact(updated: Contact): void {
    this.contactsCollection.update((list) =>
      list.map((contact) => (contact.id === updated.id ? updated : contact))
    );
  }

  deleteContact(id: number): void {
    this.contactsCollection.update((list) =>
      list.filter((contact) => contact.id !== id)
    );
  }
}
