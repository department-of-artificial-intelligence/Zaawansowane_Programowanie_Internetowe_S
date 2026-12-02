import { Component, computed, inject, signal } from '@angular/core';
import { ContactService } from '../contact.service';
import { Contact, Guid } from '../model/contact';
import { Search } from '../search/search';
import { ContactDetails } from '../contact-details/contact-details';
import { ContactForm } from '../contact-form/contact-form';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';
import { StarRating } from '../star-rating/star-rating';

// Aplikacja "Kontakty" z wykładu, rozszerzona o:
//  - zad. 18: edycję i usuwanie kontaktu (usuwanie z oknem potwierdzenia)
//  - zad. 19: ocenę gwiazdkową (model()) przechowywaną w usłudze + "Wyzeruj ocenę"
//  - zad. 20: ocenę tylko do odczytu w szczegółach kontaktu
//  - zad. 22: przycisk "Wyczyść formularz" (viewChild + NgForm.resetForm) – w ContactForm
@Component({
  selector: 'app-contacts-list',
  imports: [Search, ContactDetails, ContactForm, ConfirmDialog, StarRating],
  templateUrl: './contacts-list.html',
  styleUrl: './contacts-list.css',
})
export class ContactsList {
  protected readonly contactService = inject(ContactService);

  protected readonly isListShown = signal(true);
  protected readonly title = computed(() => (this.isListShown() ? 'Ukryj listę' : 'Pokaż listę'));

  // pamiętamy id – obiekt kontaktu jest podmieniany przy edycji i zmianie oceny
  protected readonly selectedId = signal<Guid | undefined>(undefined);
  protected readonly selectedContact = computed(() => {
    const id = this.selectedId();
    return id === undefined ? undefined : this.contactService.findById(id);
  });

  protected readonly formMode = signal<'create' | 'edit' | undefined>(undefined);
  protected readonly contactToDelete = signal<Contact | undefined>(undefined);

  protected toggleList() {
    this.isListShown.update(v => !v);
  }

  protected changeContact(contact: Contact) {
    this.formMode.set(undefined);
    this.selectedId.set(contact.id);
  }

  protected contactClosed() {
    this.selectedId.set(undefined);
  }

  protected showForm() {
    this.formMode.set('create');
  }

  protected startEdit() {
    this.formMode.set('edit');
  }

  protected formClosed() {
    this.formMode.set(undefined);
  }

  protected deleteDecided(confirmed: boolean) {
    const contact = this.contactToDelete();
    if (confirmed && contact) {
      this.contactService.removeContact(contact.id);
      if (this.selectedId() === contact.id) {
        this.selectedId.set(undefined);
      }
    }
    this.contactToDelete.set(undefined);
  }
}
