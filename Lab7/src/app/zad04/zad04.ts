import { Component, signal } from '@angular/core';
import { Link } from './link';
import { Zad04Szczegoly } from './zad04-szczegoly/zad04-szczegoly';

@Component({
  selector: 'app-zad04',
  imports: [Zad04Szczegoly],
  templateUrl: './zad04.html',
  styleUrl: './zad04.css'
})
export class Zad04 {
  protected links = signal<Link[]>([
    { name: 'Angular', url: 'https://angular.dev',
      description: 'Oficjalna dokumentacja frameworka Angular – poradniki, API i przykłady.' },
    { name: 'MDN', url: 'https://developer.mozilla.org',
      description: 'Dokumentacja technologii webowych: HTML, CSS i JavaScript.' },
    { name: 'GitHub', url: 'https://github.com',
      description: 'Serwis do hostowania repozytoriów Git i współpracy przy kodzie.' },
    { name: 'YouTube', url: 'https://youtube.com',
      description: 'Serwis z filmami – również z kursami programowania.' },
  ]);

  protected selected = signal<Link | undefined>(undefined);

  protected select(link: Link) {
    this.selected.set(link);
  }

  protected closeDetails() {
    this.selected.set(undefined);
  }
}