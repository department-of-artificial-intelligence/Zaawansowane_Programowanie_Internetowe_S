import { Component, signal } from '@angular/core';

type Link = {
  name: string;
  url: string;
};

@Component({
  selector: 'app-zadanie6',
  imports: [],
  templateUrl: './zadanie6.html',
  styleUrl: './zadanie6.css',
})
export class Zadanie6 {
  protected readonly links: Link[] = [
    { name: 'Angular', url: 'https://angular.dev' },
    { name: 'MDN Web Docs', url: 'https://developer.mozilla.org' },
    { name: 'TypeScript', url: 'https://www.typescriptlang.org' },
    { name: 'GitHub', url: 'https://github.com' },
    { name: 'Stack Overflow', url: 'https://stackoverflow.com' },
  ];

  // wybór pojedynczy: pamiętamy tylko JEDEN zaznaczony link (jego adres)
  protected readonly selectedUrl = signal<string | null>(null);

  protected select(event: Event, link: Link) {
    event.preventDefault();
    this.selectedUrl.set(link.url);
  }
}
