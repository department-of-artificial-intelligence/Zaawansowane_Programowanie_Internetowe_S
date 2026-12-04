import { Injectable, signal } from '@angular/core';

export interface Contact {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  rating: number;
}

@Injectable({
  providedIn: 'root',
})
export class Zadanie19Contacts {
  private readonly contactsCollection = signal<Contact[]>([
    {
      id: 1,
      firstName: 'Jan',
      lastName: 'Kowalski',
      phone: '501-234-567',
      email: 'jan.kowalski@example.com',
      rating: 4,
    },
    {
      id: 2,
      firstName: 'Anna',
      lastName: 'Nowak',
      phone: '602-345-678',
      email: 'anna.nowak@example.com',
      rating: 5,
    },
    {
      id: 3,
      firstName: 'Piotr',
      lastName: 'Zieliński',
      phone: '703-456-789',
      email: 'piotr.zielinski@example.com',
      rating: 0,
    },
  ]);

  readonly contacts = this.contactsCollection.asReadonly();

  updateRating(contactId: number, rating: number): void {
    this.contactsCollection.update((list) =>
      list.map((contact) =>
        contact.id === contactId ? { ...contact, rating } : contact
      )
    );
  }
}
