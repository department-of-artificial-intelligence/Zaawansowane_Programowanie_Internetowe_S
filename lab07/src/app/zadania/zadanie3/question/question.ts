import { Component, output } from '@angular/core';

@Component({
  selector: 'app-z3-question',
  templateUrl: './question.html',
  styles: `.question { margin-top: 8px; padding: 8px 12px; background: #fff7d6; border-radius: 4px; }`,
})
export class Z3Question {
  // przekazuje rodzicowi odpowiedź użytkownika
  readonly answered = output<boolean>();

  protected answer(value: boolean) {
    this.answered.emit(value);
  }
}
