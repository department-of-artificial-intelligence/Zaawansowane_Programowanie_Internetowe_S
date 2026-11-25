import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-zadanie13',
  imports: [],
  templateUrl: './zadanie13.html',
  styleUrl: './zadanie13.css',
})
export class Zadanie13 {
  // tekst wpisany w pole input
  protected readonly celsius = signal('');

  // wynik przeliczany automatycznie przy każdej zmianie celsius
  protected readonly result = computed(() => {
    const text = this.celsius().trim().replace(',', '.');
    if (text === '') {
      return 'Wprowadź temperaturę w stopniach Celsjusza';
    }
    const c = Number(text);
    if (isNaN(c)) {
      return 'Wprowadzona wartość nie jest liczbą!';
    }
    const f = c * 9 / 5 + 32;
    return `${c} °C = ${Math.round(f * 100) / 100} °F`;
  });

  protected readonly isError = computed(() => this.result().includes('nie jest liczbą'));

  // zdarzenie (input) – wywoływane przy każdym naciśnięciu klawisza
  protected onInput(event: Event) {
    this.celsius.set((event.target as HTMLInputElement).value);
  }
}
