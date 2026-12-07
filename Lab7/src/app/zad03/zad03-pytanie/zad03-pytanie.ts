import { Component, output } from '@angular/core';

@Component({
  selector: 'app-zad03-pytanie',
  imports: [],
  templateUrl: './zad03-pytanie.html',
  styleUrl: './zad03-pytanie.css'
})
export class Zad03Pytanie {
  answer = output<boolean>();

  protected yes() {
    this.answer.emit(true);
  }

  protected no() {
    this.answer.emit(false);
  }
}