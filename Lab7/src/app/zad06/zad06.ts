import { Component,signal } from '@angular/core';

type Link = {name:string; url: string };

@Component({
  imports: [],
  selector: 'app-zad06',
  styleUrl: './zad06.css',
  templateUrl: './zad06.html',
})
export class Zad06 {
  protected readonly links: Link[] = [
    { name: 'Angular', url: 'https://angular.dev' },
    { name: 'MDN',     url: 'https://developer.mozilla.org' },
    { name: 'GitHub',  url: 'https://github.com' },
    { name: 'YouTube', url: 'https://youtube.com' },
  ];

  protected readonly selected = signal<Set<number>>(new Set());

  protected toggle(i: number) {
    this.selected.update(set => {
      const copy = new Set(set);
      copy.has(i) ? copy.delete(i) : copy.add(i);
      return copy;
    });
  }
}
