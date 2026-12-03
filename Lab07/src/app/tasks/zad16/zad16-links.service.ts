import { Injectable, signal } from '@angular/core';

// zadanie16
export interface LinkItem {
  id: number;
  name: string;
  url: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class Zad16LinksService {
  private linksCollection = signal<LinkItem[]>([
    {
      id: 1,
      name: 'Angular',
      url: 'https://angular.dev',
      description: 'Oficjalna dokumentacja frameworka Angular.'
    },
    {
      id: 2,
      name: 'Bootstrap',
      url: 'https://getbootstrap.com',
      description: 'Popularny framework CSS do tworzenia interfejsów.'
    }
  ]);

  private editedLinkState = signal<LinkItem | undefined>(undefined);

  readonly links = this.linksCollection.asReadonly();
  readonly editedLink = this.editedLinkState.asReadonly();

  startEdit(link: LinkItem): void {
    this.editedLinkState.set(link);
  }

  cancelEdit(): void {
    this.editedLinkState.set(undefined);
  }

  saveLink(data: Omit<LinkItem, 'id'> & { id?: number }): void {
    if (data.id !== undefined) {
      this.linksCollection.update(list =>
        list.map(item => (item.id === data.id ? { ...item, ...data, id: data.id } : item))
      );
    } else {
      const nextId =
        this.linksCollection().length > 0
          ? Math.max(...this.linksCollection().map(l => l.id)) + 1
          : 1;
      this.linksCollection.update(list => [
        ...list,
        { id: nextId, name: data.name, url: data.url, description: data.description }
      ]);
    }
    this.editedLinkState.set(undefined);
  }
}