import { Component, signal } from '@angular/core';
import { Drugi } from './drugi/drugi';

@Component({
  selector: 'app-root',
  imports: [Drugi],
  template: `
    <h2>Pierwszy komponent</h2>
    <button (click)="pokazDrugi()">Pokaż drugi komponent</button>

    @if (czyWidoczny()) {
      <app-drugi (odpowiedz)="obsluzOdpowiedz($event)" />
    }

    @if (komunikatOdpowiedzi()) {
      <p><strong>{{ komunikatOdpowiedzi() }}</strong></p>
    }
  `
})
export class App {
  czyWidoczny = signal(false);
  komunikatOdpowiedzi = signal<string>('');

  pokazDrugi(): void {
    this.czyWidoczny.set(true);
    this.komunikatOdpowiedzi.set('');
  }

  obsluzOdpowiedz(chceDalej: boolean): void {
    this.czyWidoczny.set(false);
    
    if (chceDalej) {
      this.komunikatOdpowiedzi.set('Cieszę się! Idźmy dalej!');
    } else {
      this.komunikatOdpowiedzi.set('Przykro mi, że się męczysz!');
    }
  }
}
