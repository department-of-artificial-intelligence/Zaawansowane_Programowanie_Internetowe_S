import { Component, output } from '@angular/core';

@Component({
  selector: 'app-zadanie2-message',
  imports: [],
  templateUrl: './zadanie2-message.html',
  styleUrl: './zadanie2-message.css',
})
export class Zadanie2Message {
  // Zdarzenie wyjściowe bez dodatkowych danych (typ void)
  hideRequested = output<void>();

  protected requestHide(): void {
    this.hideRequested.emit();
  }
}
