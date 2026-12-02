import { Component, output } from '@angular/core';

@Component({
  selector: 'app-zadanie3-question',
  imports: [],
  templateUrl: './zadanie3-question.html',
  styleUrl: './zadanie3-question.css',
})
export class Zadanie3Question {
  answered = output<boolean>();

  protected choose(decision: boolean): void {
    this.answered.emit(decision);
  }
}
