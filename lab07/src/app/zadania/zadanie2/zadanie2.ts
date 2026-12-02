import { Component, signal } from '@angular/core';
import { Z2Message } from './message/message';

@Component({
  selector: 'app-zadanie2',
  imports: [Z2Message],
  templateUrl: './zadanie2.html',
})
export class Zadanie2 {
  protected readonly isMessageShown = signal(false);

  protected show() {
    this.isMessageShown.set(true);
  }

  // wywoływana, gdy drugi komponent wyemituje zdarzenie hideRequested
  protected hide() {
    this.isMessageShown.set(false);
  }
}
