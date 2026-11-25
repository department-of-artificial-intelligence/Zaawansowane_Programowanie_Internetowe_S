import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-zadanie8',
  imports: [],
  templateUrl: './zadanie8.html',
  styleUrl: './zadanie8.css',
})
export class Zadanie8 {
  protected readonly value = signal(0);

  // Tak – wystarczy JEDNA procedura obsługi zdarzenia,
  // której przekazujemy o ile zmienić wartość: change(1), change(-2) itd.
  protected change(delta: number) {
    this.value.update(v => v + delta);
  }
}
