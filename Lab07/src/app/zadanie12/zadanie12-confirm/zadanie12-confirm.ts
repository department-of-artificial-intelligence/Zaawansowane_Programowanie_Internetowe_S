import { Component, input, output } from '@angular/core';
import type { FavoriteLink } from '../zadanie12';

@Component({
  selector: 'app-zadanie12-confirm',
  imports: [],
  templateUrl: './zadanie12-confirm.html',
  styleUrl: './zadanie12-confirm.css',
})
export class Zadanie12Confirm {
  link = input.required<FavoriteLink>();
  confirmed = output<boolean>();

  protected respond(decision: boolean): void {
    this.confirmed.emit(decision);
  }
}
