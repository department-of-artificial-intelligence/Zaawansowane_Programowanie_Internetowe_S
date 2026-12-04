import { Component, input, output } from '@angular/core';
import type { Contact } from '../../services/zadanie18-contacts';

@Component({
  selector: 'app-zadanie18-confirm',
  imports: [],
  templateUrl: './zadanie18-confirm.html',
  styleUrl: './zadanie18-confirm.css',
})
export class Zadanie18Confirm {
  contact = input.required<Contact>();
  confirmed = output<boolean>();

  protected respond(decision: boolean): void {
    this.confirmed.emit(decision);
  }
}
