import { Component, signal } from '@angular/core';
import { Zad2Second } from '../zad2-second/zad2-second';

@Component({
  selector: 'app-zad2-first',
  imports: [Zad2Second],
  templateUrl: './zad2-first.html',
  styleUrl: './zad2-first.css',
})
export class Zad2First {
  // zadanie2
  protected isSecondVisible = signal(false);

  protected showSecond() {
    this.isSecondVisible.set(true);
  }

  protected hideSecond() {
    this.isSecondVisible.set(false);
  }
}
