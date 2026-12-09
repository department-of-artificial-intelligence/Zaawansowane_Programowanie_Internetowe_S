import { Component, signal } from '@angular/core';
import { Message } from './message';

@Component({
  selector: 'app-task01',
  imports: [Message],
  templateUrl: './task01.html',
})
export class Task01 {
  protected isShown = signal(false);

  protected show() {
    this.isShown.set(true);
  }
}
