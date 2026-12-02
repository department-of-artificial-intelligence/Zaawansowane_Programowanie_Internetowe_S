import { Component, signal } from '@angular/core';
import { Z1Message } from './message/message';

// Komponent pierwszy (rodzic) – zawiera przycisk, który wyświetla drugi komponent
@Component({
  selector: 'app-zadanie1',
  imports: [Z1Message],
  templateUrl: './zadanie1.html',
})
export class Zadanie1 {
  protected readonly isMessageShown = signal(false);

  protected show() {
    this.isMessageShown.set(true);
  }
}
