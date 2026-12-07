import { Component, signal } from '@angular/core';
import { Zad01Komunikat } from './zad01-komunikat/zad01-komunikat';

@Component({
  selector: 'app-zad01',
  imports: [Zad01Komunikat],
  templateUrl: './zad01.html',
  styleUrl: './zad01.css'
})
export class Zad01 {
  protected isShown = signal(false);

  protected show() {
    this.isShown.set(true);
  }
}