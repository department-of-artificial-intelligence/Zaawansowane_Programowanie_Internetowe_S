import { Component, signal } from '@angular/core';
import { Second } from '../second/second';

@Component({
  selector: 'app-first',
  imports: [Second],
  templateUrl: './first.html',
  styleUrl: './first.css',
})
export class First {
  protected isSecondVisible = signal(false);

  protected showSecond() {
    this.isSecondVisible.set(true);
  }
}
