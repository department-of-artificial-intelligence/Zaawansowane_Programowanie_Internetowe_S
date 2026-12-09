import { Component, output } from '@angular/core';

@Component({
  selector: 'app-hidable-message',
  imports: [],
  templateUrl: './hidable-message.html',
})
export class HidableMessage {
  closed = output<void>();

  protected hide() {
    this.closed.emit();
  }
}
