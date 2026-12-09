import { Component, output } from '@angular/core';

@Component({
  selector: 'app-question',
  imports: [],
  templateUrl: './question.html',
})
export class Question {
  answered = output<boolean>();
}
