import { Component, computed, inject, signal } from '@angular/core';
import { Zad20ContactDetails } from '../zad20-contact-details/zad20-contact-details';
import { Zad20ContactService } from '../zad20-contact.service';
import { Contact } from '../zad20-models';

@Component({
  selector: 'app-zad20-contacts-list',
  imports: [Zad20ContactDetails],
  templateUrl: './zad20-contacts-list.html',
  styleUrl: './zad20-contacts-list.css'
})
export class Zad20ContactsList {
  // zadanie20
  protected contactService = inject(Zad20ContactService);
  protected selectedContactId = signal<string | undefined>(undefined);

  protected selectedContact = computed(() => {
    const id = this.selectedContactId();
    return id ? this.contactService.contacts().find(c => c.id === id) : undefined;
  });

  protected selectContact(contact: Contact) {
    this.selectedContactId.set(contact.id);
  }

  protected closeDetails() {
    this.selectedContactId.set(undefined);
  }

  protected updateContactRating(newRating: number) {
    const id = this.selectedContactId();
    if (id) {
      this.contactService.updateRating(id, newRating);
    }
  }
}