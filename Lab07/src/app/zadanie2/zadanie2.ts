import { Component, signal } from '@angular/core';
import { Zadanie2Message } from './zadanie2-message/zadanie2-message';

@Component({
  selector: 'app-zadanie2',
  imports: [Zadanie2Message],
  templateUrl: './zadanie2.html',
  styleUrl: './zadanie2.css',
})
export class Zadanie2 {
  protected readonly isSecondVisible = signal(false);

  protected showSecondComponent(): void {
    this.isSecondVisible.set(true);
  }

  protected hideSecondComponent(): void {
    this.isSecondVisible.set(false);
  }
}
