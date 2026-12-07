import { Component, signal } from '@angular/core';
import { Zad03Pytanie } from './zad03-pytanie/zad03-pytanie';

@Component({
  selector: 'app-zad03',
  imports: [Zad03Pytanie],
  templateUrl: './zad03.html',
  styleUrl: './zad03.css'
})
export class Zad03 {
  protected isShown = signal(false);
  protected message = signal('');

  protected show() {
    this.message.set('');
    this.isShown.set(true);
  }

  protected onAnswer(answer: boolean) {
    this.isShown.set(false);
    this.message.set(answer
      ? 'Cieszę się! Idźmy dalej!'
      : 'Przykro mi, że się męczysz!');
  }
}