import { Component, signal } from '@angular/core';
import { Counter } from './counter/counter';

@Component({
  selector: 'app-zadanie21',
  imports: [Counter],
  templateUrl: './zadanie21.html',
  styleUrl: './zadanie21.css',
})
export class Zadanie21 {
  protected readonly initialCount = 7;
  protected readonly limitMessage = signal('');

  protected onLimitReached(value: number): void {
    this.limitMessage.set(`Uwaga! Licznik osiągnął wartość graniczną: ${value}.`);
  }

  protected clearMessage(): void {
    this.limitMessage.set('');
  }
}
