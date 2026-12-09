import { Component, signal } from '@angular/core';
import { Question } from './question';

@Component({
  selector: 'app-task03',
  imports: [Question],
  templateUrl: './task03.html',
})
export class Task03 {
  protected isShown = signal(false);
  protected answer = signal('');

  protected show() {
    this.answer.set('');
    this.isShown.set(true);
  }

  protected answered(yes: boolean) {
    this.isShown.set(false);
    this.answer.set(yes ? 'Cieszę się! Idźmy dalej!' : 'Przykro mi, że się męczysz!');
  }
}
