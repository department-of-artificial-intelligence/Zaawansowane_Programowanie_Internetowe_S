import { Component, input, output } from '@angular/core';
import { WebLink } from '../zad5-link-details/zad5-link-details';

@Component({
  selector: 'app-zad5-delete-confirm',
  imports: [],
  templateUrl: './zad5-delete-confirm.html',
  styleUrl: './zad5-delete-confirm.css',
})
export class Zad5DeleteConfirm {
  // zadanie5
  link = input.required<WebLink>();
  confirmed = output<boolean>();

  protected onConfirm(decision: boolean) {
    this.confirmed.emit(decision);
  }
}
