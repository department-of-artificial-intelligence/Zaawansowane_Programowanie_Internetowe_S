
import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  celsius = signal('');

  fahrenheit = computed(() => {
    const wartosc = this.celsius();

    if (wartosc.trim() === '') {
      return 'Wpisz temperaturę w stopniach Celsjusza.';
    }

    const liczba = Number(wartosc);

    if (!Number.isFinite(liczba)) {
      return 'Podana wartość nie jest liczbą!';
    }

    const wynik = (liczba * 9 / 5) + 32;

    return wynik.toFixed(2) + ' °F';
  });

}
