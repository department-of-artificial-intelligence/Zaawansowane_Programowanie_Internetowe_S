import { Injectable, signal } from '@angular/core';
import { Page } from '../models/page';

@Injectable({
  providedIn: 'root'
})
export class PageService {
  private pagesSignal = signal<Page[]>([
    { id: 1, title: 'Google', url: 'https://google.com', description: 'Wyszukiwarka' },
    { id: 2, title: 'Angular', url: 'https://angular.dev', description: 'Dokumentacja Angular' }
  ]);

  pages = this.pagesSignal.asReadonly();

  findById(id: number): Page | undefined {
    return this.pagesSignal().find(p => p.id === id);
  }

  addPage(page: Omit<Page, 'id'>): void {
    const nextId = this.pagesSignal().length > 0
      ? Math.max(...this.pagesSignal().map(p => p.id)) + 1
      : 1;
    this.pagesSignal.update(list => [...list, { id: nextId, ...page }]);
  }

  removePage(id: number): void {
    this.pagesSignal.update(list => list.filter(p => p.id !== id));
  }
}