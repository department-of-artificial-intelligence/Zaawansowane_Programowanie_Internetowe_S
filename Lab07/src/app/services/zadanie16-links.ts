import { Injectable, signal } from '@angular/core';

export interface FavoriteLink {
  id: number;
  name: string;
  url: string;
  description: string;
}

@Injectable({
  providedIn: 'root',
})
export class Zadanie16Links {
  private readonly linksCollection = signal<FavoriteLink[]>([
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

  readonly links = this.linksCollection.asReadonly();

  addLink(data: Omit<FavoriteLink, 'id'>): void {
    const current = this.linksCollection();
    const nextId =
      current.length > 0 ? Math.max(...current.map((item) => item.id)) + 1 : 1;

    const created: FavoriteLink = {
      id: nextId,
      ...data,
    };

    this.linksCollection.update((list) => [...list, created]);
  }

  updateLink(updated: FavoriteLink): void {
    this.linksCollection.update((list) =>
      list.map((item) => (item.id === updated.id ? updated : item))
    );
  }

  deleteLink(id: number): void {
    this.linksCollection.update((list) => list.filter((item) => item.id !== id));
  }
}
