import { Injectable, signal } from '@angular/core';

export type Sex = 'Female' | 'Male';

export interface Contact {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  sex: Sex;
}

@Injectable({
  providedIn: 'root',
})
export class Contacts {
  private readonly contactsCollection = signal<Contact[]>([
    {
      id: 1,
      firstName: 'Jan',
      lastName: 'Kowalski',
      phone: '501-234-567',
      email: 'jan.kowalski@example.com',
      sex: 'Male',
    },
    {
      id: 2,
      firstName: 'Anna',
      lastName: 'Nowak',
      phone: '602-345-678',
      email: 'anna.nowak@example.com',
      sex: 'Female',
    },
    {
      id: 3,
      firstName: 'Piotr',
      lastName: 'Zieliński',
      phone: '703-456-789',
      email: 'piotr.zielinski@example.com',
      sex: 'Male',
    },
  ]);

  readonly contacts = this.contactsCollection.asReadonly();

  findById(id: number): Contact | undefined {
    return this.contactsCollection().find((contact) => contact.id === id);
  }

  addContact(data: Omit<Contact, 'id'>): Contact {
    const current = this.contactsCollection();
    const nextId =
      current.length > 0 ? Math.max(...current.map((c) => c.id)) + 1 : 1;

    const created: Contact = {
      id: nextId,
      ...data,
    };

    this.contactsCollection.update((list) => [...list, created]);
    return created;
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
