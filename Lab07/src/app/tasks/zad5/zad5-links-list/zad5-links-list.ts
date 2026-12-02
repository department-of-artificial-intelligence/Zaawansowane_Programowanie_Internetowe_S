import { Component, signal } from '@angular/core';
import { WebLink, Zad5LinkDetails } from '../zad5-link-details/zad5-link-details';
import { Zad5DeleteConfirm } from '../zad5-delete-confirm/zad5-delete-confirm';

@Component({
  selector: 'app-zad5-links-list',
  imports: [Zad5LinkDetails, Zad5DeleteConfirm],
  templateUrl: './zad5-links-list.html',
  styleUrl: './zad5-links-list.css',
})
export class Zad5LinksList {
  // zadanie5
  protected links = signal<WebLink[]>([
    {
      id: 1,
      name: 'Dokumentacja Angular',
      url: 'https://angular.dev',
      description: 'Oficjalna dokumentacja frameworka Angular, poradniki oraz referencja API.',
    },
    {
      id: 2,
      name: 'Bootstrap 5',
      url: 'https://getbootstrap.com',
      description: 'Popularna biblioteka CSS do szybkiego budowania responsywnych interfejsów.',
    },
    {
      id: 3,
      name: 'MDN Web Docs',
      url: 'https://developer.mozilla.org',
      description: 'Kompendium wiedzy o standardach HTML, CSS, JavaScript oraz Web API.',
    },
  ]);

  protected selectedLink = signal<WebLink | undefined>(undefined);
  protected linkToDelete = signal<WebLink | undefined>(undefined);

  protected selectLink(link: WebLink) {
    this.linkToDelete.set(undefined); // ukrywa potwierdzenie usunięcia, jeśli było otwarte
    this.selectedLink.set(link);
  }

  protected closeDetails() {
    this.selectedLink.set(undefined);
  }

  protected requestDelete(link: WebLink, event: Event) {
    event.stopPropagation(); // zapobiega jednoczesnemu zaznaczeniu elementu listy
    this.selectedLink.set(undefined); // zastępuje szczegóły strony komponentem potwierdzenia
    this.linkToDelete.set(link);
  }

  protected handleDeleteConfirm(shouldDelete: boolean) {
    const target = this.linkToDelete();
    if (shouldDelete && target) {
      this.links.update((list) => list.filter((item) => item.id !== target.id));
    }
    this.linkToDelete.set(undefined);
  }
}
