import { Component, signal } from '@angular/core';
import { Link } from '../model/link';

@Component({
  selector: 'app-task05',
  imports: [],
  templateUrl: './task05.html',
  styleUrl: './task05.css',
})
export class Task05 {
  protected readonly links = signal<Link[]>([
    { name: 'Angular', url: 'https://angular.dev' },
    { name: 'TypeScript', url: 'https://www.typescriptlang.org' },
    { name: 'MDN', url: 'https://developer.mozilla.org' },
  ]);

  protected readonly selected = signal<Link[]>([]);

  protected select(link: Link) {
    this.selected.update(list =>
      list.includes(link) ? list.filter(item => item !== link) : [...list, link]);
  }
}
