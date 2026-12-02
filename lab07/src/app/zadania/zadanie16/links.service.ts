import { computed, Service, signal } from '@angular/core';
import { createLinks, Link } from '../links';

// Usługa zarządzająca listą ulubionych stron (zadanie 16)
@Service()
export class LinksService {
  private readonly linksCollection = signal<Link[]>(createLinks());
  private readonly edited = signal<Link | undefined>(undefined);

  readonly links = this.linksCollection.asReadonly();
  // strona aktualnie edytowana w formularzu (undefined = dodawanie nowej)
  readonly editedLink = this.edited.asReadonly();
  readonly count = computed(() => this.linksCollection().length);

  add(link: Link) {
    this.linksCollection.update(list => [...list, link]);
  }

  update(oldLink: Link, newLink: Link) {
    this.linksCollection.update(list => list.map(l => (l === oldLink ? newLink : l)));
  }

  remove(link: Link) {
    this.linksCollection.update(list => list.filter(l => l !== link));
    if (this.edited() === link) {
      this.edited.set(undefined);
    }
  }

  startEdit(link: Link) {
    this.edited.set(link);
  }

  stopEdit() {
    this.edited.set(undefined);
  }
}
