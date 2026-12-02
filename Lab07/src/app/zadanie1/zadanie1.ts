import { Component, signal } from '@angular/core';
import { Zadanie1Message } from './zadanie1-message/zadanie1-message';

@Component({
  selector: 'app-zadanie1',
  imports: [Zadanie1Message],
  templateUrl: './zadanie1.html',
  styleUrl: './zadanie1.css',
})
export class Zadanie1 {
  protected readonly isSecondVisible = signal(false);

  protected showSecondComponent(): void {
    this.isSecondVisible.set(true);
  }
}
