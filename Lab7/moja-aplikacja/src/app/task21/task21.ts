import { Component, signal } from '@angular/core';
import { Counter } from './counter';

@Component({
  selector: 'app-task21',
  imports: [Counter],
  templateUrl: './task21.html',
})
export class Task21 {
  protected message = signal('');

  protected limit(value: number) {
    this.message.set(`Licznik osiągnął wartość ${value}`);
  }
}
