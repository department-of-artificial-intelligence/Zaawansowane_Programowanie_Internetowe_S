import { Component, signal } from '@angular/core';
import { createLinks } from '../data';
import { Link } from '../Model/link';
import { LinkForm } from './link-form';

@Component({
  selector: 'app-task10',
  imports: [LinkForm],
  templateUrl: './task10.html',
})
export class Task10 {
  protected links = signal(createLinks());
  protected editing = signal<Link | undefined>(undefined);

  protected save(link: Link) {
    const editing = this.editing();
    if (editing) {
      this.links.update(list => list.map(l => l === editing ? link : l));
      this.editing.set(undefined);
    }
    else {
      this.links.update(list => [...list, link]);
    }
  }
}
