import { Component, output } from '@angular/core';

@Component({
  selector: 'app-zad3-second',
  imports: [],
  templateUrl: './zad3-second.html',
  styleUrl: './zad3-second.css',
})
export class Zad3Second {
  // zadanie3
  answered = output<boolean>();

  protected onAnswer(decision: boolean) {
    this.answered.emit(decision);
  }
}
