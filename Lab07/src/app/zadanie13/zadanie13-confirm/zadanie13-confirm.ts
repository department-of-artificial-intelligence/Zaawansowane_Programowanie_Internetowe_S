import { Component, input, output } from '@angular/core';
import type { FavoriteLink } from '../zadanie13';

@Component({
  selector: 'app-zadanie13-confirm',
  imports: [],
  templateUrl: './zadanie13-confirm.html',
  styleUrl: './zadanie13-confirm.css',
})
export class Zadanie13Confirm {
  link = input.required<FavoriteLink>();
  confirmed = output<boolean>();

  protected respond(decision: boolean): void {
    this.confirmed.emit(decision);
  }
}
