import { Component, input, output } from '@angular/core';
import type { FavoriteLink } from '../zadanie10';

@Component({
  selector: 'app-zadanie10-confirm',
  imports: [],
  templateUrl: './zadanie10-confirm.html',
  styleUrl: './zadanie10-confirm.css',
})
export class Zadanie10Confirm {
  link = input.required<FavoriteLink>();
  confirmed = output<boolean>();

  protected respond(decision: boolean): void {
    this.confirmed.emit(decision);
  }
}
