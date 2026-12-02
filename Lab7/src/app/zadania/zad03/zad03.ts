import { Component, signal } from '@angular/core';
import { Pytanie } from './pytanie/pytanie';

@Component({
  selector: 'app-zad03',
  imports: [Pytanie],
  template: `
    <button class="btn btn-primary mb-3" (click)="zapytaj()">Zadaj pytanie</button>
    @if (komunikat()) {
      <p class="fs-5">{{ komunikat() }}</p>
    }
    @if (czyPytanie()) {
      <app-pytanie (odpowiedz)="odpowiedz($event)" />
    }
  `,
})
export class Zad03 {
  protected readonly czyPytanie = signal(false);
  protected readonly komunikat = signal('');

  protected zapytaj() {
    this.komunikat.set('');
    this.czyPytanie.set(true);
  }

  protected odpowiedz(tak: boolean) {
    this.czyPytanie.set(false);
    this.komunikat.set(tak ? 'Cieszę się! Idźmy dalej!' : 'Przykro mi, że się męczysz!');
  }
}
