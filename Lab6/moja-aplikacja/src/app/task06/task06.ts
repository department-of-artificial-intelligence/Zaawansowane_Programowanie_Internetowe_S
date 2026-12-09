import { Component, signal } from '@angular/core';
import { Link } from '../model/link';

@Component({
  selector: 'app-task06',
  imports: [],
  templateUrl: './task06.html',
  styleUrl: './task06.css',
})
export class Task06 {
  protected readonly links = signal<Link[]>([
    { name: 'Angular', url: 'https://angular.dev' },
    { name: 'TypeScript', url: 'https://www.typescriptlang.org' },
    { name: 'MDN', url: 'https://developer.mozilla.org' },
  ]);

  protected readonly selected = signal<Link | undefined>(undefined);

  protected select(link: Link) {
    this.selected.set(link);
  }
}
