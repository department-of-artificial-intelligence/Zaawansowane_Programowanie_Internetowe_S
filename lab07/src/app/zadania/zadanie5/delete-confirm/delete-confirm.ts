import { Component, input, output } from '@angular/core';
import { Link } from '../../links';

// Trzeci komponent – prośba o potwierdzenie usunięcia
@Component({
  selector: 'app-z5-delete-confirm',
  templateUrl: './delete-confirm.html',
  styleUrl: './delete-confirm.css',
})
export class Z5DeleteConfirm {
  readonly link = input.required<Link>();
  // true = usuń, false = rezygnacja
  readonly decided = output<boolean>();

  protected decide(confirmed: boolean) {
    this.decided.emit(confirmed);
  }
}
