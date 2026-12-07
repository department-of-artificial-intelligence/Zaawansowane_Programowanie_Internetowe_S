import { Component, computed, OnInit, signal } from '@angular/core';
import { Contact } from '../../Model/contact';
import { Email } from '../../Model/email';
import { createGuid } from '../../Model/guid';
import { Search } from '../search/search';
import { ContactDetails } from '../contact-details/contact-details';

@Component({
  selector: 'app-contacts-list',
  imports: [Search, ContactDetails],
  templateUrl: './contacts-list.html',
  styleUrl: './contacts-list.css',
})
export class ContactsList implements OnInit {
  protected contacts = signal<Contact[]>([]);
  protected searchTerm = signal("");

  protected displayedContacts = computed(() =>
    this.contacts().filter(c => c.lastName.includes(this.searchTerm()))
  );

  protected numberOfContacts = computed(() =>
    this.displayedContacts().length);

  protected isListShown = signal(true);
  protected title = computed(() =>
    this.isListShown() ? 'Ukryj listę' : 'Pokaż listę');

  ngOnInit(): void {
    const prywatne = { id: createGuid(), name: 'Prywatne' };
    this.contacts.set([
      new Contact(createGuid(), 'Ala', 'Kot', 'Female',
        [new Email('ala.kot@przyklad.pl', prywatne)], 23),
      new Contact(createGuid(), 'Tomasz', 'Nowak', 'Male',
        [new Email('tomasz.nowak@przyklad.pl', prywatne)], 34),
      new Contact(createGuid(), 'Cezary', 'Adamski', 'Male',
        [new Email('cezary.adamski@przyklad.pl', prywatne)], 45),
    ]);
  }

  protected onClick() {
    this.isListShown.update(v => !v);
  }

  protected change(str: string) {
    this.searchTerm.set(str);
  }

  protected selectedContact = signal<Contact | undefined>(undefined);

  protected changeContact(contact: Contact) {
    this.selectedContact.set(contact);
  }

  protected contactClosed() {
    this.selectedContact.set(undefined);
  }
}