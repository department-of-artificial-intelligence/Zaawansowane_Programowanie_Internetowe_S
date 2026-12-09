import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Contact } from '../../Model/contact';
import { ContactService } from '../../services/contact.service';
import { Search } from '../search/search';
import { ContactDetails } from '../contact-details/contact-details';
import { CreateContact } from '../create-contact/create-contact';
import { StarRating } from '../star-rating/star-rating';

@Component({
  selector: 'app-contacts-list',
  imports: [Search, ContactDetails, CreateContact, StarRating],
  templateUrl: './contacts-list.html',
  styleUrl: './contacts-list.css',
})
export class ContactsList implements OnInit {

  protected contactService = inject(ContactService);
  protected selectedContact = signal<Contact | undefined>(undefined);
  protected editedContact = signal<Contact | undefined>(undefined);
  protected contactToDelete = signal<Contact | undefined>(undefined);
  protected isFormShown = signal(false);
  protected isListShown = signal(true);
  protected isLoaded = signal(false);
  protected title = computed(() =>
    this.isListShown() ? "Ukryj listę" : "Pokaż listę");

  ngOnInit(): void {
    setTimeout(() => {
      this.contactService.load();
      this.isLoaded.set(true);
    }, 1000);
  }

  protected showList() {
    this.isListShown.update(v => !v);
  }

  protected changeContact(contact: Contact) {
    this.selectedContact.set(contact);
  }

  protected contactClosed() {
    this.selectedContact.set(undefined);
  }

  protected showForm() {
    this.editedContact.set(undefined);
    this.isFormShown.set(true);
  }

  protected edit(contact: Contact) {
    this.selectedContact.set(undefined);
    this.editedContact.set(contact);
    this.isFormShown.set(true);
  }

  protected formClosed() {
    this.isFormShown.set(false);
  }

  protected askDelete(contact: Contact) {
    this.contactToDelete.set(contact);
  }

  protected cancelDelete() {
    this.contactToDelete.set(undefined);
  }

  protected confirmDelete() {
    const contact = this.contactToDelete();
    if (contact) {
      this.contactService.removeContact(contact.id);
      if (this.selectedContact() === contact) {
        this.selectedContact.set(undefined);
      }
    }
    this.contactToDelete.set(undefined);
  }
}
