import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { Contact } from '../../model/contact';
import { ContactService } from '../../services/contact.service';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';
import { ContactDetails } from '../contact-details/contact-details';
import { CreateContact } from '../create-contact/create-contact';
import { Search } from '../search/search';
import { StarRating } from '../star-rating/star-rating';

@Component({
  selector: 'app-contacts-list',
  imports: [Search, ContactDetails, CreateContact, StarRating, ConfirmDialog],
  templateUrl: './contacts-list.html',
  styleUrl: './contacts-list.css',
})
export class ContactsList implements OnInit {
  protected contactService = inject(ContactService);
  private destroyRef = inject(DestroyRef);

  protected selectedContact = signal<Contact | undefined>(undefined);
  protected isFormShown = signal(false);
  protected editedContact = signal<Contact | undefined>(undefined);   // zadanie 18
  protected contactToRemove = signal<Contact | undefined>(undefined); // zadanie 18
  protected isListShown = signal(true);
  protected title = computed(() => (this.isListShown() ? 'Ukryj listę' : 'Pokaż listę'));

  // Zadanie 24: dane pojawiają się dopiero po ok. 1 sekundzie
  ngOnInit(): void {
    if (this.contactService.isLoaded()) {
      return;
    }
    const timer = setTimeout(() => this.contactService.loadContacts(), 1000);
    // gdy komponent zniknie przed upływem sekundy, nie wczytujemy danych
    this.destroyRef.onDestroy(() => clearTimeout(timer));
  }

  protected onClick() {
    this.isListShown.update(v => !v);
  }

  protected changeContact(contact: Contact) {
    this.closeRightPanel();
    this.selectedContact.set(contact);
  }

  protected contactClosed() {
    this.selectedContact.set(undefined);
  }

  protected showForm() {
    this.closeRightPanel();
    this.isFormShown.set(true);
  }

  protected formClosed() {
    this.isFormShown.set(false);
    this.editedContact.set(undefined);
  }

  // Zadanie 18: edycja w tym samym formularzu co dodawanie
  protected edit(contact: Contact, event: Event) {
    event.stopPropagation();   // kliknięcie przycisku nie zaznacza wiersza
    this.closeRightPanel();
    this.editedContact.set(contact);
    this.isFormShown.set(true);
  }

  // Zadanie 18: usuwanie dopiero po potwierdzeniu w oknie dialogowym
  protected askRemove(contact: Contact, event: Event) {
    event.stopPropagation();
    this.contactToRemove.set(contact);
  }

  protected confirmRemove() {
    const contact = this.contactToRemove();
    if (contact) {
      this.contactService.removeContact(contact.id);
      if (this.selectedContact()?.id === contact.id) this.selectedContact.set(undefined);
      if (this.editedContact()?.id === contact.id) this.formClosed();
    }
    this.contactToRemove.set(undefined);
  }

  protected cancelRemove() {
    this.contactToRemove.set(undefined);
  }

  // Zadanie 19: komponent nadrzędny odczytuje i ustawia ocenę
  protected rate(contact: Contact, value: number) {
    this.contactService.rate(contact.id, value);
  }

  protected resetRating(contact: Contact, event: Event) {
    event.stopPropagation();
    this.contactService.rate(contact.id, 0);
  }

  private closeRightPanel() {
    this.selectedContact.set(undefined);
    this.isFormShown.set(false);
    this.editedContact.set(undefined);
  }
}
