import { Component, input, output } from '@angular/core';
import type { FavoriteLink } from '../zadanie11';

@Component({
  selector: 'app-zadanie11-confirm',
  imports: [],
  templateUrl: './zadanie11-confirm.html',
  styleUrl: './zadanie11-confirm.css',
})
export class Zadanie11Confirm {
  link = input.required<FavoriteLink>();
  confirmed = output<boolean>();

  protected respond(decision: boolean): void {
    this.confirmed.emit(decision);
  }
}
