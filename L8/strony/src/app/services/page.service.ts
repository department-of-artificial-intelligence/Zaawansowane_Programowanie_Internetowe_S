import { Injectable, signal } from '@angular/core';
import { Page } from '../Model/Page';

@Injectable({ providedIn: 'root' })
export class PageService {
  pages = signal<Page[]>([
    new Page(1, "Google", "https://google.com"),
    new Page(2, "Wikipedia", "https://wikipedia.org"),
    new Page(3, "Angular", "https://angular.dev")
  ]);

  private nextId = 4;

  findById(id: number): Page | undefined {
    return this.pages().find(p => p.id === id);
  }

  addPage(title: string, url: string) {
    const page = new Page(this.nextId, title, url);
    this.nextId++;
    this.pages.update(list => [...list, page]);
  }

  updatePage(id: number, title: string, url: string) {
    this.pages.update(list =>
      list.map(p => p.id === id ? new Page(id, title, url) : p));
  }

  removePage(id: number) {
    this.pages.update(list => list.filter(p => p.id !== id));
  }
}
