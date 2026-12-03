import { Injectable, signal } from '@angular/core';
import { Contact } from './zad19-models';

// zadanie19
@Injectable({
  providedIn: 'root'
})
export class Zad19ContactService {
  private contactsCollection = signal<Contact[]>([
    new Contact(
      '1',
      'Ala',
      'Kot',
      'Female',
      [{ value: 'ala.kot@przyklad.pl', category: 'Prywatne' }],
      4
    ),
    new Contact(
      '2',
      'Tomasz',
      'Nowak',
      'Male',
      [{ value: 'tomasz.nowak@przyklad.pl', category: 'Służbowe' }],
      2
    ),
    new Contact(
      '3',
      'Cezary',
      'Adamski',
      'Male',
      [{ value: 'cezary.adamski@przyklad.pl', category: 'Prywatne' }],
      0
    )
  ]);

  readonly contacts = this.contactsCollection.asReadonly();

  updateRating(contactId: string, newRating: number): void {
    this.contactsCollection.update(list =>
      list.map(c =>
        c.id === contactId
          ? new Contact(c.id, c.firstName, c.lastName, c.sex, c.emails, newRating)
          : c
      )
    );
  }
}