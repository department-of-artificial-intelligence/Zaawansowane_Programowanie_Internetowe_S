import { Component, signal } from '@angular/core';
import { Zad02Komunikat } from './zad02-komunikat/zad02-komunikat';

@Component({
  selector: 'app-zad02',
  imports: [Zad02Komunikat],
  templateUrl: './zad02.html',
  styleUrl: './zad02.css'
})
export class Zad02 {
  protected isShown = signal(false);

  protected show() {
    this.isShown.set(true);
  }

  protected hide() {
    this.isShown.set(false);
  }
}