import { Injectable, signal } from '@angular/core';

export interface Page {
  id: number;
  title: string;
  content: string;
}

@Injectable({
  providedIn: 'root'
})
export class PageService {
  private pagesSignal = signal<Page[]>([
    { id: 1, title: 'Strona główna', content: 'Treść pierwszej przykładowej strony.' },
    { id: 2, title: 'Regulamin', content: 'Zasady korzystania z serwisu.' }
  ]);

  pages = this.pagesSignal.asReadonly();

  findById(id: number): Page | undefined {
    return this.pagesSignal().find(p => p.id === id);
  }

  addPage(title: string, content: string): void {
    const nextId = this.pagesSignal().length > 0
      ? Math.max(...this.pagesSignal().map(p => p.id)) + 1
      : 1;
    this.pagesSignal.update(list => [...list, { id: nextId, title, content }]);
  }

  removePage(id: number): void {
    this.pagesSignal.update(list => list.filter(p => p.id !== id));
  }

  updatePage(id: number, title: string, content: string): void {
    this.pagesSignal.update(list =>
      list.map(p => (p.id === id ? { ...p, title, content } : p))
    );
  }
}