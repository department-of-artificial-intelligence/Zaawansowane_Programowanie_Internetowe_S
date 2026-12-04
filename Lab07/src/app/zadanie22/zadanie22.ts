import { Component, signal } from '@angular/core';
import {
  CreateContact,
  type CreatedContactData,
} from './create-contact/create-contact';

interface ContactItem extends CreatedContactData {
  id: number;
}

@Component({
  selector: 'app-zadanie22',
  imports: [CreateContact],
  templateUrl: './zadanie22.html',
  styleUrl: './zadanie22.css',
})
export class Zadanie22 {
  protected readonly contacts = signal<ContactItem[]>([
    {
      id: 1,
      firstName: 'Ala',
      lastName: 'Kot',
      sex: 'Female',
      email: 'ala.kot@przyklad.pl',
      emailCategory: 'Prywatne',
      age: 23,
    },
    {
      id: 2,
      firstName: 'Tomasz',
      lastName: 'Nowak',
      sex: 'Male',
      email: 'tomasz.nowak@przyklad.pl',
      emailCategory: 'Służbowe',
      age: 34,
    },
  ]);

  protected onContactCreated(data: CreatedContactData): void {
    const nextId =
      this.contacts().length > 0
        ? Math.max(...this.contacts().map((c) => c.id)) + 1
        : 1;

    this.contacts.update((list) => [...list, { id: nextId, ...data }]);
  }
}
