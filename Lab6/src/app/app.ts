import { Component, signal } from '@angular/core';
import { First } from './first/first';
import { Zad01 } from './zadania/zad01/zad01';
import { Zad02 } from './zadania/zad02/zad02';
import { Zad03 } from './zadania/zad03/zad03';
import { Zad04 } from './zadania/zad04/zad04';
import { Zad05 } from './zadania/zad05/zad05';
import { Zad06 } from './zadania/zad06/zad06';
import { Zad07 } from './zadania/zad07/zad07';
import { Zad08 } from './zadania/zad08/zad08';
import { Zad09 } from './zadania/zad09/zad09';
import { Zad10 } from './zadania/zad10/zad10';
import { Zad11 } from './zadania/zad11/zad11';
import { Zad12 } from './zadania/zad12/zad12';
import { Zad13 } from './zadania/zad13/zad13';

@Component({
  selector: 'app-root',
  imports: [First, Zad01, Zad02, Zad03, Zad04, Zad05, Zad06, Zad07,
            Zad08, Zad09, Zad10, Zad11, Zad12, Zad13],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly zadania = [
    { numer: 1, tytul: 'Imię i nazwisko po kliknięciu' },
    { numer: 2, tytul: 'Efekty rozłączne (klasa)' },
    { numer: 3, tytul: 'Efekty łącznie' },
    { numer: 4, tytul: 'Włączanie i wyłączanie efektów' },
    { numer: 5, tytul: 'Ulubione linki – wybór wielokrotny' },
    { numer: 6, tytul: 'Ulubione linki – wybór pojedynczy' },
    { numer: 7, tytul: 'Licznik +1 / -1' },
    { numer: 8, tytul: 'Licznik ±1, ±2 – jedna procedura' },
    { numer: 9, tytul: 'Galeria z komunikatem' },
    { numer: 10, tytul: 'Galeria – przyciski nieaktywne' },
    { numer: 11, tytul: 'Galeria – przyciski znikają' },
    { numer: 12, tytul: 'Ocena gwiazdkami' },
    { numer: 13, tytul: 'Celsjusz → Fahrenheit' },
  ];

  // 0 = przykład z instrukcji (komponent First)
  protected readonly wybrane = signal(1);

  protected wybierz(numer: number) {
    this.wybrane.set(numer);
  }
}
