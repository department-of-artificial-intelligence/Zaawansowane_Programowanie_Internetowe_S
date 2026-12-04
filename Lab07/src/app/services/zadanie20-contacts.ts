import { Injectable, signal } from '@angular/core';

export interface Contact {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  rating: number;
  canEdit: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class Zadanie20Contacts {
  private readonly contactsCollection = signal<Contact[]>([
    {
      id: 1,
      firstName: 'Jan',
      lastName: 'Kowalski',
      phone: '501-234-567',
      email: 'jan.kowalski@example.com',
      rating: 4,
      canEdit: true,
    },
    {
      id: 2,
      firstName: 'Anna',
      lastName: 'Nowak',
      phone: '602-345-678',
      email: 'anna.nowak@example.com',
      rating: 5,
      canEdit: false,
    },
    {
      id: 3,
      firstName: 'Piotr',
      lastName: 'Zieliński',
      phone: '703-456-789',
      email: 'piotr.zielinski@example.com',
      rating: 2,
      canEdit: true,
    },
    {
      id: 4,
      firstName: 'Katarzyna',
      lastName: 'Wójcik',
      phone: '804-567-890',
      email: 'katarzyna.wojcik@example.com',
      rating: 3,
      canEdit: false,
    },
  ]);

  readonly contacts = this.contactsCollection.asReadonly();

  updateRating(contactId: number, rating: number): void {
    this.contactsCollection.update((list) =>
      list.map((contact) =>
        contact.id === contactId && contact.canEdit
          ? { ...contact, rating }
          : contact
      )
    );
  }
}
