import { Component, signal } from '@angular/core';
import { przykladoweStrony, Strona } from '../../model/strona';
import { PotwierdzenieUsuniecia } from '../wspolne/potwierdzenie-usuniecia/potwierdzenie-usuniecia';
import { SzczegolyStrony } from '../wspolne/szczegoly-strony/szczegoly-strony';

@Component({
  selector: 'app-zad05',
  imports: [SzczegolyStrony, PotwierdzenieUsuniecia],
  templateUrl: './zad05.html',
})
export class Zad05 {
  protected readonly strony = signal<Strona[]>(przykladoweStrony());
  protected readonly wybrana = signal<Strona | undefined>(undefined);
  protected readonly doUsuniecia = signal<Strona | undefined>(undefined);

  protected pokazSzczegoly(strona: Strona) {
    this.doUsuniecia.set(undefined);   // jeden komponent zastępuje drugi
    this.wybrana.set(strona);
  }

  protected zapytajOUsuniecie(strona: Strona, event: Event) {
    event.stopPropagation();           // przycisk nie otwiera szczegółów
    this.wybrana.set(undefined);
    this.doUsuniecia.set(strona);
  }

  protected usun() {
    const strona = this.doUsuniecia();
    if (strona) {
      this.strony.update(lista => lista.filter(s => s.id !== strona.id));
    }
    this.doUsuniecia.set(undefined);
  }
}
