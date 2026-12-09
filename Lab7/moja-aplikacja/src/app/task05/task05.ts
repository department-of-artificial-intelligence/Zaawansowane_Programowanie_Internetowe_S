import { Component, signal } from '@angular/core';
import { createLinks } from '../data';
import { Link } from '../Model/link';
import { LinkDetails } from '../shared/link-details';
import { ConfirmDelete } from '../shared/confirm-delete';

@Component({
  selector: 'app-task05',
  imports: [LinkDetails, ConfirmDelete],
  templateUrl: './task05.html',
})
export class Task05 {
  protected links = signal(createLinks());
  protected selected = signal<Link | undefined>(undefined);
  protected toDelete = signal<Link | undefined>(undefined);

  protected select(link: Link) {
    this.toDelete.set(undefined);
    this.selected.set(link);
  }

  protected askDelete(link: Link) {
    this.selected.set(undefined);
    this.toDelete.set(link);
  }

  protected remove(link: Link) {
    this.links.update(list => list.filter(l => l !== link));
    this.toDelete.set(undefined);
  }
}
