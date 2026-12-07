import { Component,signal } from '@angular/core';

type Link = {name:string; url: string };

@Component({
  imports: [],
  selector: 'app-zad05',
  styleUrl: './zad05.css',
  templateUrl: './zad05.html',
})
export class Zad05 {
  protected readonly links: Link[] = [
    { name: 'Angular', url: 'https://angular.dev' },
    { name: 'MDN',     url: 'https://developer.mozilla.org' },
    { name: 'GitHub',  url: 'https://github.com' },
    { name: 'YouTube', url: 'https://youtube.com' },
  ];

  protected readonly selected = signal(new Set<number>());

  protected toggle(i: number) {
    this.selected.update(set => {
      const copy = new Set(set);
      copy.has(i) ? copy.delete(i) : copy.add(i);
      return copy;
    });
  }
}
