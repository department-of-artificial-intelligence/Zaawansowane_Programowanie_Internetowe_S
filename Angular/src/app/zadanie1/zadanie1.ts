import { Component, signal } from '@angular/core';

interface Link {
  nazwa: string;
  url: string;
  wybrany: boolean;
}

@Component({
  imports: [],
  selector: 'app-zadanie1',
  styleUrl: './zadanie1.css',
  templateUrl: './zadanie1.html',
})
export class Zadanie1 {
  //zadania 1-4
  protected readonly imie = signal('');
  protected readonly Duza = signal(false);
  protected readonly Kolor = signal(false);
  protected pokaz() {
    this.imie.set('Karyna Yeviteieva');
  }
  protected zmienCzcionke() {
    this.Duza.update((Duza) => !Duza);
  }
  protected zmienKolor() {
    this.Kolor.update((Kolor) => !Kolor);
  }
  //zadania 5-6
  linki = signal<Link[]>([
    { nazwa: 'Angular', url: 'https://angular.dev', wybrany: false },
    { nazwa: 'TypeScript', url: 'https://www.typescriptlang.org', wybrany: false },
    { nazwa: 'React', url: 'https://react.dev', wybrany: false },
  ]);
  KliknijLink(klikniety: Link) {
    this.linki.update((lista) =>
      lista.map((link) => ({
        ...link,
        wybrany: link === klikniety,
      })),
    );
  }

  //zadania 7-8
  protected licznik = signal(0);
  protected zmien(liczba: number) {
    this.licznik.update((wartosc) => wartosc + liczba);
  }
  //Zadania 9-11
  zdjecia: string[] = [
    'https://picsum.photos/id/10/400/250',
    'https://picsum.photos/id/20/400/250',
    'https://picsum.photos/id/30/400/250',
    'https://picsum.photos/id/40/400/250',
  ];

  indeks = signal(0);
  komunikat = signal('');

  poprzednie() {
    if (this.indeks() === 0) {
      this.komunikat.set('Jest to pierwsze zdjęcie i nie może być wyświetlone wcześniejsze.');
    } else {
      this.indeks.update((i) => i - 1);
      this.komunikat.set('');
    }
  }

  nastepne() {
    if (this.indeks() === this.zdjecia.length - 1) {
      this.komunikat.set('Jest to ostatnie zdjęcie i nie może być wyświetlone następne.');
    } else {
      this.indeks.update((i) => i + 1);
      this.komunikat.set('');
    }
  }
  //Zadanie 12
  ocena = signal(0);

  rate(wartosc: number) {
    this.ocena.set(wartosc);
  }
  //Zadanie 13
  fahrenheit = signal<number | null>(null);
  komunikat2 = signal('Wpisz temperaturę w stopniach Celsjusza.');

  przelicz(event: Event) {
    const tekst = (event.target as HTMLInputElement).value.trim();

    if (tekst === '') {
      this.fahrenheit.set(null);
      this.komunikat2.set('Wpisz temperaturę w stopniach Celsjusza.');
      return;
    }

    const celsjusz = Number(tekst);

    if (isNaN(celsjusz)) {
      this.fahrenheit.set(null);
      this.komunikat2.set('Wprowadzona wartość nie jest liczbą.');
    } else {
      const wynik = Number((celsjusz * 1.8 + 32).toFixed(2));
      this.fahrenheit.set(wynik);
      this.komunikat2.set('');
    }
  }
}
