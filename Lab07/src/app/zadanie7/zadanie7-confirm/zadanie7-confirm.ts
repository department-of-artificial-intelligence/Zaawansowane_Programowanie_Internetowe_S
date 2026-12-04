import { Component, input, output } from '@angular/core';
import type { FavoriteLink } from '../zadanie7';

@Component({
  selector: 'app-zadanie7-confirm',
  imports: [],
  templateUrl: './zadanie7-confirm.html',
  styleUrl: './zadanie7-confirm.css',
})
export class Zadanie7Confirm {
  link = input.required<FavoriteLink>();
  confirmed = output<boolean>();

  protected respond(decision: boolean): void {
    this.confirmed.emit(decision);
  }
}
