import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-zad08',
  styleUrl: './zad08.css',
  templateUrl: './zad08.html',
})
export class Zad08 {
  protected readonly wartosc = signal(0);

  // Tak - jedna procedura obsługi wystarczy dla wszystkich przycisków.
  // Każdy przycisk przekazuje w argumencie, o ile zmienić wartość.
  protected zmien(o: number) {
    this.wartosc.update(w => w + o);
  }
}
