import { Component, signal } from '@angular/core';
import { WebPage, Zad4LinkDetails } from '../zad4-link-details/zad4-link-details';

@Component({
  selector: 'app-zad4-links-list',
  imports: [Zad4LinkDetails],
  templateUrl: './zad4-links-list.html',
  styleUrl: './zad4-links-list.css',
})
export class Zad4LinksList {
  // zadanie4
  protected pages = signal<WebPage[]>([
    {
      id: 1,
      name: 'Angular',
      url: 'https://angular.dev',
      description: 'Oficjalna strona frameworka Angular — dokumentacja, samouczki i nowości.',
    },
    {
      id: 2,
      name: 'TypeScript',
      url: 'https://www.typescriptlang.org',
      description:
        'Dokumentacja języka TypeScript rozszerzającego JavaScript o statyczne typowanie.',
    },
    {
      id: 3,
      name: 'Bootstrap',
      url: 'https://getbootstrap.com',
      description: 'Biblioteka gotowych komponentów i klas stylów CSS do budowy interfejsów.',
    },
  ]);

  protected selectedPage = signal<WebPage | undefined>(undefined);

  protected selectPage(page: WebPage) {
    this.selectedPage.set(page);
  }

  protected closeDetails() {
    this.selectedPage.set(undefined);
  }
}
