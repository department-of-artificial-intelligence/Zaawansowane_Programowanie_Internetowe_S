import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-zad03',
  styleUrl: './zad03.css',
  templateUrl: './zad03.html',
})
export class Zad03 {
  protected readonly tekst = signal('');
  // obiekt w [class]: każda klasa włączana niezależnie (kod 6.20 w instrukcji)
  protected readonly klasy = signal({ duzy: false, przekreslony: false });

  protected pokazImieINazwisko() {
    this.tekst.set('Jakub Smolen');
  }

  protected powieksz() {
    this.klasy.update(k => ({ ...k, duzy: true }));
  }

  protected przekresl() {
    this.klasy.update(k => ({ ...k, przekreslony: true }));
  }
}
