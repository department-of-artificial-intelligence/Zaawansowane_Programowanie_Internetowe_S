import { Component, signal } from '@angular/core';
import { Z3Question } from './question/question';

@Component({
  selector: 'app-zadanie3',
  imports: [Z3Question],
  templateUrl: './zadanie3.html',
})
export class Zadanie3 {
  protected readonly isQuestionShown = signal(false);
  protected readonly answerMessage = signal('');

  protected showQuestion() {
    this.answerMessage.set('');
    this.isQuestionShown.set(true);
  }

  // true = "Tak", false = "Nie"
  protected answered(wantsToLearn: boolean) {
    this.isQuestionShown.set(false);
    this.answerMessage.set(wantsToLearn ? 'Cieszę się! Idźmy dalej!' : 'Przykro mi, że się męczysz!');
  }
}
