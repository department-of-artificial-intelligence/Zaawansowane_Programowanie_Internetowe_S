import { Component } from '@angular/core';
import { Strona } from './strona.model';
import { Szczegoly } from './szczegoly';
import { Potwierdzenie } from './potwierdzenie';

@Component({
  selector: 'app-lista-stron',
  standalone: true,
  imports: [Szczegoly, Potwierdzenie],
  template: `
    <h2>Lista stron (Zadania 4 i 5)</h2>
    <ul>
      @for (s of strony; track s.id) {
        <li (click)="pokazSzczegoly(s)" style="cursor: pointer; margin: 8px 0; padding: 6px; background: #f1f1f1;">
          <strong>{{ s.nazwa }}</strong>
          <button (click)="pytajOUsuniecie($event, s)" style="float: right;">Usuń</button>
        </li>
      }
    </ul>

    @if (wybranaStrona) {
      <app-szczegoly [strona]="wybranaStrona" />
    }

    @if (stronaDoUsuniecia) {
      <app-potwierdzenie [strona]="stronaDoUsuniecia" (decyzja)="obsluzUsuniecie($event)" />
    }
  `
})
export class ListaStron {
  strony: Strona[] = [
    { id: 1, nazwa: 'Angular', url: 'https://angular.dev', opis: 'Oficjalna dokumentacja Angulara.' },
    { id: 2, nazwa: 'TypeScript', url: 'https://www.typescriptlang.org', opis: 'Język oparty na JavaScript z typowaniem.' },
    { id: 3, nazwa: 'MDN Web Docs', url: 'https://developer.mozilla.org', opis: 'Baza wiedzy o technologiach webowych.' }
  ];

  wybranaStrona: Strona | null = null;
  stronaDoUsuniecia: Strona | null = null;

  pokazSzczegoly(s: Strona) {
    this.wybranaStrona = s;
    this.stronaDoUsuniecia = null; 
  }

  pytajOUsuniecie(event: Event, s: Strona) {
    event.stopPropagation(); 
    this.stronaDoUsuniecia = s;
    this.wybranaStrona = null; 
  }

  obsluzUsuniecie(tak: boolean) {
    if (tak && this.stronaDoUsuniecia) {
      this.strony = this.strony.filter(x => x.id !== this.stronaDoUsuniecia?.id);
    }
    this.stronaDoUsuniecia = null;
  }
}
