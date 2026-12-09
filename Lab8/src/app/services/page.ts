import { Injectable } from '@angular/core';

export interface PageItem {
  id: number;
  title: string;
  slug: string;
  description: string;
  content: string;
}

@Injectable({
  providedIn: 'root'
})
export class PageService {
  private pages: PageItem[] = [
    {
      id: 1,
      title: 'Strona główna',
      slug: '/home',
      description: 'Podstawowa strona startowa serwisu.',
      content: 'Pełna treść strony nr 1 w systemie.'
    },
    {
      id: 2,
      title: 'O projekcie',
      slug: '/about',
      description: 'Informacje o autorach i celu aplikacji.',
      content: 'Aplikacja stworzona w ramach Laboratorium 8 z Angulara.'
    },
    {
      id: 3,
      title: 'Kontakt',
      slug: '/contact',
      description: 'Dane kontaktowe i formularz.',
      content: 'Skontaktuj się z nami pod adresem kontakt@lab8.pl.'
    }
  ];

  getPages(): PageItem[] {
    return this.pages;
  }

  getPageById(id: number): PageItem | undefined {
    return this.pages.find(p => p.id === id);
  }

  addPage(data: Omit<PageItem, 'id'>): void {
    const nextId = this.pages.length > 0
      ? Math.max(...this.pages.map(p => p.id)) + 1
      : 1;

    this.pages.push({
      id: nextId,
      ...data
    });
  }

  deletePage(id: number): void {
    this.pages = this.pages.filter(p => p.id !== id);
  }
}
