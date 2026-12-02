import { Component, signal } from '@angular/core';
import { Drugi } from './drugi/drugi';

@Component({
  selector: 'app-root',
  imports: [Drugi],
  template: `
    <h2>Pierwszy komponent</h2>
    <button (click)="pokazDrugi()">Pokaż drugi komponent</button>

    @if (czyWidoczny()) {
      <app-drugi (ukryjMnie)="ukryjDrugi()" />
    }
  `
})
export class App {
  czyWidoczny = signal(false);

  pokazDrugi(): void {
    this.czyWidoczny.set(true);
  }

  ukryjDrugi(): void {
    this.czyWidoczny.set(false);
  }
}
