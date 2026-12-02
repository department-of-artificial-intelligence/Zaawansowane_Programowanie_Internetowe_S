import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-zad01',
  styleUrl: './zad01.css',
  templateUrl: './zad01.html',
})
export class Zad01 {
  protected readonly tekst = signal('');

  protected pokazImieINazwisko() {
    this.tekst.set('Jakub Smolen');
  }
}
