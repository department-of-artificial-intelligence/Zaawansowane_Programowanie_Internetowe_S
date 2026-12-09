
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  zdjecia = [
    { adres: 'Zdjecia/L1.png', nazwa: 'Zdjęcie 1' },
    { adres: 'Zdjecia/L2.png', nazwa: 'Zdjęcie 2' },
    { adres: 'Zdjecia/None.png', nazwa: 'Zdjęcie 3' }
  ];

  aktualneZdjecie: number = 0;
  komunikat: string = '';

  nastepne() {
    if (this.aktualneZdjecie < this.zdjecia.length - 1) {
      this.aktualneZdjecie++;
      this.komunikat = '';
    } else {
      this.komunikat = 'To jest ostatnie zdjęcie!';
    }
  }

  poprzednie() {
    if (this.aktualneZdjecie > 0) {
      this.aktualneZdjecie--;
      this.komunikat = '';
    } else {
      this.komunikat = 'To jest pierwsze zdjęcie!';
    }
  }

}
