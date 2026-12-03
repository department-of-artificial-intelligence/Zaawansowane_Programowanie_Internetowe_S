import { Component, computed, inject, signal } from '@angular/core';
import { Zad19ContactDetails } from '../zad19-contact-details/zad19-contact-details';
import { Zad19ContactService } from '../zad19-contact.service';
import { Contact } from '../zad19-models';

@Component({
  selector: 'app-zad19-contacts-list',
  imports: [Zad19ContactDetails],
  templateUrl: './zad19-contacts-list.html',
  styleUrl: './zad19-contacts-list.css'
})
export class Zad19ContactsList {
  // zadanie19
  protected contactService = inject(Zad19ContactService);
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