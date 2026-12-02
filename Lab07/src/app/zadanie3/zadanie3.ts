import { Component, signal } from '@angular/core';
import { Zadanie3Question } from './zadanie3-question/zadanie3-question';

@Component({
  selector: 'app-zadanie3',
  imports: [Zadanie3Question],
  templateUrl: './zadanie3.html',
  styleUrl: './zadanie3.css',
})
export class Zadanie3 {
  protected readonly isQuestionVisible = signal(false);
  protected readonly feedbackMessage = signal('');

  protected showQuestion(): void {
    this.feedbackMessage.set('');
    this.isQuestionVisible.set(true);
  }

  protected onAnswered(decision: boolean): void {
    this.isQuestionVisible.set(false);
    this.feedbackMessage.set(
      decision ? 'Cieszę się! Idźmy dalej!' : 'Przykro mi, że się męczysz!'
    );
  }
}
