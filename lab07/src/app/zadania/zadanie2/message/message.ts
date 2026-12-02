import { Component, output } from '@angular/core';

// Drugi komponent – nie może sam się ukryć, więc wysyła rodzicowi żądanie ukrycia
@Component({
  selector: 'app-z2-message',
  templateUrl: './message.html',
  styles: `.message { margin-top: 8px; padding: 8px 12px; background: #e8f4ff; border-radius: 4px; }`,
})
export class Z2Message {
  readonly hideRequested = output<void>();

  protected requestHide() {
    this.hideRequested.emit();
  }
}
