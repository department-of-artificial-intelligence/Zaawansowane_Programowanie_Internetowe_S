import { Component, signal } from '@angular/core';
import { przykladoweStrony, Strona } from '../../model/strona';
import { SzczegolyStrony } from '../wspolne/szczegoly-strony/szczegoly-strony';

// Rozszerzenie zadania 6 z poprzednich zajęć (wybór pojedynczy) o opis i komponent szczegółów
@Component({
  selector: 'app-zad04',
  imports: [SzczegolyStrony],
  templateUrl: './zad04.html',
})
export class Zad04 {
  protected readonly strony = przykladoweStrony();
  protected readonly wybrana = signal<Strona | undefined>(undefined);
}
