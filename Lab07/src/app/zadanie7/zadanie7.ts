import { Component, signal } from '@angular/core';
import { Zadanie7Details } from './zadanie7-details/zadanie7-details';
import { Zadanie7Confirm } from './zadanie7-confirm/zadanie7-confirm';

export interface FavoriteLink {
  id: number;
  name: string;
  url: string;
  description: string;
}

@Component({
  selector: 'app-zadanie7',
  imports: [Zadanie7Details, Zadanie7Confirm],
  templateUrl: './zadanie7.html',
  styleUrl: './zadanie7.css',
})
export class Zadanie7 {
  protected readonly links = signal<FavoriteLink[]>([
    {
      id: 1,
      name: 'Dokumentacja Angular',
      url: 'https://angular.dev',
      description: 'Oficjalne przewodniki, dokumentacja API oraz interaktywne samouczki frameworka Angular.',
    },
    {
      id: 2,
      name: 'TypeScript Handbook',
      url: 'https://www.typescriptlang.org',
      description: 'Kompletny podręcznik języka TypeScript opisujący system typów, interfejsy oraz typy generyczne.',
    },
    {
      id: 3,
      name: 'Dokumentacja RxJS',
      url: 'https://rxjs.dev',
      description: 'Dokumentacja biblioteki programowania reaktywnego z opisem strumieni Observable i operatorów.',
    },
    {
      id: 4,
      name: 'MDN Web Docs',
      url: 'https://developer.mozilla.org',
      description: 'Baza wiedzy o standardach sieciowych HTML, CSS oraz JavaScript prowadzona przez organizację Mozilla.',
    },
  ]);

  protected readonly selectedLink = signal<FavoriteLink | undefined>(undefined);
  protected readonly linkToDelete = signal<FavoriteLink | undefined>(undefined);

  protected selectLink(link: FavoriteLink, event: MouseEvent): void {
    event.preventDefault();
    this.linkToDelete.set(undefined);
    this.selectedLink.set(link);
  }

  protected requestDelete(link: FavoriteLink, event: MouseEvent): void {
    event.stopPropagation();
    this.selectedLink.set(undefined);
    this.linkToDelete.set(link);
  }

  protected handleDeleteConfirmation(confirmed: boolean): void {
    const target = this.linkToDelete();
    if (confirmed && target) {
      this.links.update((list) => list.filter((item) => item.id !== target.id));
    }
    this.linkToDelete.set(undefined);
  }
}
