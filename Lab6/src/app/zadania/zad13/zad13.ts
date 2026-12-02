import { Component, computed, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-zad13',
  styleUrl: './zad13.css',
  templateUrl: './zad13.html',
})
export class Zad13 {
  protected readonly celsjusz = signal('');

  // computed przelicza wynik automatycznie przy każdej zmianie pola
  protected readonly wynik = computed(() => {
    const tekst = this.celsjusz().trim().replace(',', '.');
    if (tekst === '') {
      return 'Wprowadź temperaturę w stopniach Celsjusza.';
    }
    const c = Number(tekst);
    if (!Number.isFinite(c)) {
      return `"${this.celsjusz()}" nie jest liczbą.`;
    }
    const f = c * 9 / 5 + 32;
    return `${c} °C = ${Number(f.toFixed(2))} °F`;
  });

  protected zmiana(event: Event) {
    this.celsjusz.set((event.target as HTMLInputElement).value);
  }
}
