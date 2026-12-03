import { Component, signal } from '@angular/core';
import { NewContact, Zad22CreateContact } from '../zad22-create-contact/zad22-create-contact';

@Component({
  selector: 'app-zad22-container',
  imports: [Zad22CreateContact],
  templateUrl: './zad22-container.html',
  styleUrl: './zad22-container.css'
})
export class Zad22Container {
  // zadanie22
  protected addedContacts = signal<NewContact[]>([]);

  protected onContactCreated(contact: NewContact) {
    this.addedContacts.update(list => [...list, contact]);
  }
}