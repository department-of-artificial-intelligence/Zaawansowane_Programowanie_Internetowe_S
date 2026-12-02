import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-zad02',
  styleUrl: './zad02.css',
  templateUrl: './zad02.html',
})
export class Zad02 {
  protected readonly tekst = signal('');
  // w danej chwili przypisana jest tylko jedna klasa, więc efekty się wykluczają
  protected readonly klasa = signal('');

  protected pokazImieINazwisko() {
    this.tekst.set('Jakub Smolen');
  }

  protected powieksz() {
    this.klasa.set('duzy');
  }

  protected przekresl() {
    this.klasa.set('przekreslony');
  }
}
