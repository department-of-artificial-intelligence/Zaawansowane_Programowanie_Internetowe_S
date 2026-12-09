import { Injectable, signal } from '@angular/core';
import { Page } from '../models/page';

@Injectable({ providedIn: 'root' })
export class PageService {
  // Lista stron trzymana w signalu
  readonly pages = signal<Page[]>([
    { id: 1, title: 'Angular', url: 'https://angular.dev', description: 'Strona frameworka Angular' },
    { id: 2, title: 'MDN', url: 'https://developer.mozilla.org', description: 'Dokumentacja HTML, CSS i JS' },
    { id: 3, title: 'Bootstrap', url: 'https://getbootstrap.com', description: 'Biblioteka stylów CSS' },
  ]);

  findById(id: number): Page | undefined {
    return this.pages().find(p => p.id === id);
  }

  add(page: Omit<Page, 'id'>) {
    // Nowe id = największe id + 1
    const newId = Math.max(0, ...this.pages().map(p => p.id)) + 1;
    this.pages.update(list => [...list, { id: newId, ...page }]);
  }

  update(page: Page) {
    this.pages.update(list => list.map(p => p.id === page.id ? page : p));
  }

  remove(id: number) {
    this.pages.update(list => list.filter(p => p.id !== id));
  }
}
