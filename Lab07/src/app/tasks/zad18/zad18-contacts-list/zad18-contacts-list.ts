import { Component, computed, inject, signal } from '@angular/core';
import { Zad18ContactDetails } from '../zad18-contact-details/zad18-contact-details';
import { Zad18ContactForm } from '../zad18-contact-form/zad18-contact-form';
import { Zad18ContactService } from '../zad18-contact.service';
import { Contact } from '../zad18-models';
import { Zad18Search } from '../zad18-search/zad18-search';

@Component({
  selector: 'app-zad18-contacts-list',
  imports: [Zad18Search, Zad18ContactDetails, Zad18ContactForm],
  templateUrl: './zad18-contacts-list.html',
  styleUrl: './zad18-contacts-list.css'
})
export class Zad18ContactsList {
  // zadanie18
  protected contactService = inject(Zad18ContactService);

  protected selectedContact = signal<Contact | undefined>(undefined);
  protected editedContact = signal<Contact | undefined>(undefined);
  protected contactToDelete = signal<Contact | undefined>(undefined);

  protected isFormShown = signal(false);
  protected isListShown = signal(true);

  protected title = computed(() => (this.isListShown() ? 'Ukryj listę' : 'Pokaż listę'));

  protected toggleList() {
    this.isListShown.update(v => !v);
  }

  protected changeContact(contact: Contact) {
    this.isFormShown.set(false);
    this.editedContact.set(undefined);
    this.selectedContact.set(contact);
  }

  protected contactClosed() {
    this.selectedContact.set(undefined);
  }

  protected showCreateForm() {
    this.selectedContact.set(undefined);
    this.editedContact.set(undefined);
    this.isFormShown.set(true);
  }

  protected startEdit(contact: Contact) {
    this.selectedContact.set(undefined);
    this.editedContact.set(contact);
    this.isFormShown.set(true);
  }

  protected formClosed(savedContact?: Contact) {
    this.isFormShown.set(false);
    this.editedContact.set(undefined);
    if (savedContact) {
      this.selectedContact.set(savedContact);
    }
  }

  protected requestDelete(contact: Contact, event?: Event) {
    event?.stopPropagation();
    this.contactToDelete.set(contact);
  }

  protected cancelDelete() {
    this.contactToDelete.set(undefined);
  }

  protected confirmDelete() {
    const target = this.contactToDelete();
    if (target) {
      this.contactService.deleteContact(target.id);
      if (this.selectedContact()?.id === target.id) {
        this.selectedContact.set(undefined);
      }
      if (this.editedContact()?.id === target.id) {
        this.isFormShown.set(false);
        this.editedContact.set(undefined);
      }
    }
    this.contactToDelete.set(undefined);
  }
}