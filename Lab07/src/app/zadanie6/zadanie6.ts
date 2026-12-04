import { Component, signal } from '@angular/core';
import { Zadanie6Details } from './zadanie6-details/zadanie6-details';

export interface FavoriteLink {
  id: number;
  name: string;
  url: string;
  description: string;
}

@Component({
  selector: 'app-zadanie6',
  imports: [Zadanie6Details],
  templateUrl: './zadanie6.html',
  styleUrl: './zadanie6.css',
})
export class Zadanie6 {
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

  protected selectLink(link: FavoriteLink, event: MouseEvent): void {
    event.preventDefault();
    this.selectedLink.set(link);
  }
}
