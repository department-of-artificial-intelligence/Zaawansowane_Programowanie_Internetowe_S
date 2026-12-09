import { computed, Service, signal } from '@angular/core';
import { createLinks, Link } from '../links';

// Strona z zadania 16 (lab07) rozszerzona o identyfikator – potrzebny w adresach /pages/:id/...
export type Page = Link & { id: number };

// Usługa przechowująca listę stron (zadanie 2)
@Service()
export class PagesService {
  private readonly pagesCollection = signal<Page[]>(
    createLinks().map((link, i) => ({ ...link, id: i + 1 })),
  );
  private nextId = this.pagesCollection().length + 1;

  readonly pages = this.pagesCollection.asReadonly();
  readonly count = computed(() => this.pagesCollection().length);

  get(id: number): Page | undefined {
    return this.pagesCollection().find(p => p.id === id);
  }

  add(link: Link): Page {
    const page = { ...link, id: this.nextId++ };
    this.pagesCollection.update(list => [...list, page]);
    return page;
  }

  remove(id: number) {
    this.pagesCollection.update(list => list.filter(p => p.id !== id));
  }
}
