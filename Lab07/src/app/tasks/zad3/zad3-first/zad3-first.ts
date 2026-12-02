import { Component, signal } from '@angular/core';
import { Zad3Second } from '../zad3-second/zad3-second';

@Component({
  selector: 'app-zad3-first',
  imports: [Zad3Second],
  templateUrl: './zad3-first.html',
  styleUrl: './zad3-first.css',
})
export class Zad3First {
  // zadanie3
  protected isSecondVisible = signal(false);
  protected feedbackMessage = signal('');

  protected showSecond() {
    this.feedbackMessage.set('');
    this.isSecondVisible.set(true);
  }

  protected handleAnswer(wantsToLearn: boolean) {
    this.isSecondVisible.set(false);
    this.feedbackMessage.set(
      wantsToLearn ? 'Cieszę się! Idźmy dalej!' : 'Przykro mi, że się męczysz!',
    );
  }
}
