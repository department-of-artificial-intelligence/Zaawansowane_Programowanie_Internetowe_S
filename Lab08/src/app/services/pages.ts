import { Injectable, signal } from '@angular/core';

export interface FavoritePage {
  id: number;
  name: string;
  url: string;
  description: string;
}

@Injectable({
  providedIn: 'root',
})
export class Pages {
  private readonly pagesCollection = signal<FavoritePage[]>([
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

  readonly pages = this.pagesCollection.asReadonly();

  findById(id: number): FavoritePage | undefined {
    return this.pagesCollection().find((page) => page.id === id);
  }

  addPage(data: Omit<FavoritePage, 'id'>): void {
    const current = this.pagesCollection();
    const nextId =
      current.length > 0 ? Math.max(...current.map((page) => page.id)) + 1 : 1;

    const created: FavoritePage = {
      id: nextId,
      ...data,
    };

    this.pagesCollection.update((list) => [...list, created]);
  }

  updatePage(updated: FavoritePage): void {
    this.pagesCollection.update((list) =>
      list.map((page) => (page.id === updated.id ? updated : page))
    );
  }

  removePage(id: number): void {
    this.pagesCollection.update((list) =>
      list.filter((page) => page.id !== id)
    );
  }
}
