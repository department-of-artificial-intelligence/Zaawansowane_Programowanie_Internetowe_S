import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ContactService } from '../contact.service';
import { Search } from '../search/search';
import { StarRating } from '../star-rating/star-rating';

// Aplikacja "Kontakty" z zadania 18 (lab07) obsługiwana przez routing.
// Lista jest zawsze widoczna, a prawa kolumna (<router-outlet>) pokazuje komponent wybrany adresem:
//   /zadanie4/contacts            – sama lista
//   /zadanie4/contacts/create     – formularz dodawania
//   /zadanie4/contacts/:id        – szczegóły kontaktu
//   /zadanie4/contacts/:id/edit   – formularz edycji
//   /zadanie4/contacts/:id/remove – okno z pytaniem o usunięcie
@Component({
  selector: 'app-z4-contacts-list',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, Search, StarRating],
  templateUrl: './contacts-list.html',
  styleUrl: './contacts-list.css',
})
export class ContactsList {
  protected readonly contactService = inject(ContactService);

  protected readonly isListShown = signal(true);
  protected readonly title = computed(() => (this.isListShown() ? 'Ukryj listę' : 'Pokaż listę'));

  protected toggleList() {
    this.isListShown.update(v => !v);
  }
}
