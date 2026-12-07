import { Component, output } from '@angular/core';

@Component({
  selector: 'app-zad02-komunikat',
  imports: [],
  templateUrl: './zad02-komunikat.html',
  styleUrl: './zad02-komunikat.css'
})
export class Zad02Komunikat {
  hide = output<void>();

  protected onHide() {
    this.hide.emit();
  }
}