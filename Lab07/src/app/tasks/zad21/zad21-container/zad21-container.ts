import { Component, signal } from '@angular/core';
import { Zad21Counter } from '../zad21-counter/zad21-counter';

@Component({
  selector: 'app-zad21-container',
  imports: [Zad21Counter],
  templateUrl: './zad21-container.html',
  styleUrl: './zad21-container.css'
})
export class Zad21Container {
  // zadanie21
  protected limitMessage = signal('');

  protected onLimitReached(value: number) {
    this.limitMessage.set(`Uwaga! Licznik osiągnął ustalony limit: ${value}.`);
  }
}