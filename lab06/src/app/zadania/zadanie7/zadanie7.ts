import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-zadanie7',
  imports: [],
  templateUrl: './zadanie7.html',
  styleUrl: './zadanie7.css',
})
export class Zadanie7 {
  protected readonly value = signal(0);

  protected increment() {
    this.value.update(v => v + 1);
  }

  protected decrement() {
    this.value.update(v => v - 1);
  }
}
