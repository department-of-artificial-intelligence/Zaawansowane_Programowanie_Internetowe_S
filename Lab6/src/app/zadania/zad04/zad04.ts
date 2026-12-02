import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-zad04',
  styleUrl: './zad04.css',
  templateUrl: './zad04.html',
})
export class Zad04 {
  protected readonly tekst = signal('');
  protected readonly klasy = signal({ duzy: false, przekreslony: false });

  protected pokazImieINazwisko() {
    this.tekst.set('Jakub Smolen');
  }

  // każde kliknięcie odwraca stan danego efektu
  protected przelaczRozmiar() {
    this.klasy.update(k => ({ ...k, duzy: !k.duzy }));
  }

  protected przelaczPrzekreslenie() {
    this.klasy.update(k => ({ ...k, przekreslony: !k.przekreslony }));
  }
}
