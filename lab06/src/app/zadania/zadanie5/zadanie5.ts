import { Component, signal } from '@angular/core';

type Link = {
  name: string;
  url: string;
  selected: boolean;
};

@Component({
  selector: 'app-zadanie5',
  imports: [],
  templateUrl: './zadanie5.html',
  styleUrl: './zadanie5.css',
})
export class Zadanie5 {
  protected readonly links = signal<Link[]>([
    { name: 'Angular', url: 'https://angular.dev', selected: false },
    { name: 'MDN Web Docs', url: 'https://developer.mozilla.org', selected: false },
    { name: 'TypeScript', url: 'https://www.typescriptlang.org', selected: false },
    { name: 'GitHub', url: 'https://github.com', selected: false },
    { name: 'Stack Overflow', url: 'https://stackoverflow.com', selected: false },
  ]);

  // wybór wielokrotny: każdy link zaznaczamy/odznaczamy niezależnie od innych
  protected toggle(event: Event, link: Link) {
    event.preventDefault(); // nie przechodzimy na stronę, tylko zaznaczamy
    this.links.update(list =>
      list.map(l => (l === link ? { ...l, selected: !l.selected } : l)),
    );
  }
}
