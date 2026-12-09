
import { Component, signal } from '@angular/core';
import { Drugi } from './drugi/drugi';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Drugi],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  pokazDrugi = signal(false);
  komunikat = signal('');

  pokazPytanie() {
    this.pokazDrugi.set(true);
    this.komunikat.set('');
  }

  odbierzOdpowiedz(odpowiedz: boolean) {
    this.pokazDrugi.set(false);

    if (odpowiedz) {
      this.komunikat.set('Cieszę się! Idźmy dalej!');
    } else {
      this.komunikat.set('Przykro mi, że się męczysz!');
    }
  }

}
