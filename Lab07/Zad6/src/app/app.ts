
import { Component } from '@angular/core';
import { Zdjecie } from './zdjecie/zdjecie';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Zdjecie],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  zdjecia: string[] = [
    'Zdjecia/L1.png',
    'Zdjecia/L2.png',
    'Zdjecia/None.png',
  ];

  aktualneZdjecie: number = 0;

  wybierzZdjecie(index: number) {
    this.aktualneZdjecie = index;
  }

  nastepne() {
    if (this.aktualneZdjecie < this.zdjecia.length - 1) {
      this.aktualneZdjecie++;
    }
  }

  poprzednie() {
    if (this.aktualneZdjecie > 0) {
      this.aktualneZdjecie--;
    }
  }

}
