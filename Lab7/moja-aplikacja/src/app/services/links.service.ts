import { Service, signal } from '@angular/core';
import { createLinks } from '../data';
import { Link } from '../Model/link';

@Service()
export class LinksService {
  private linksCollection = signal<Link[]>(createLinks());
  private editedLink = signal<Link | undefined>(undefined);

  links = this.linksCollection.asReadonly();
  edited = this.editedLink.asReadonly();

  startEdit(link: Link): void {
    this.editedLink.set(link);
  }

  cancelEdit(): void {
    this.editedLink.set(undefined);
  }

  save(link: Link): void {
    const edited = this.editedLink();
    if (edited) {
      this.linksCollection.update(list => list.map(l => l === edited ? link : l));
      this.editedLink.set(undefined);
    }
    else {
      this.linksCollection.update(list => [...list, link]);
    }
  }
}
