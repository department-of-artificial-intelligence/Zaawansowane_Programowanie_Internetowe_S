import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-zad07',
  styleUrl: './zad07.css',
  templateUrl: './zad07.html',
})
export class Zad07 {
  protected readonly wartosc = signal(0);

  protected zwieksz() {
    this.wartosc.update(w => w + 1);
  }

  protected zmniejsz() {
    this.wartosc.update(w => w - 1);
  }
}
