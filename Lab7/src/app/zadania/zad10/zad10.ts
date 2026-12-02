import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { przykladoweStrony, Strona } from '../../model/strona';
import { PotwierdzenieUsuniecia } from '../wspolne/potwierdzenie-usuniecia/potwierdzenie-usuniecia';
import { SzczegolyStrony } from '../wspolne/szczegoly-strony/szczegoly-strony';

type DaneStrony = Omit<Strona, 'id'>;
const pusteDane = (): DaneStrony => ({ nazwa: '', adres: '', opis: '' });

// Rozszerzenie listy stron z zadania 5 o formularz dodawania
@Component({
  selector: 'app-zad10',
  imports: [FormsModule, SzczegolyStrony, PotwierdzenieUsuniecia],
  templateUrl: './zad10.html',
})
export class Zad10 {
  protected readonly strony = signal<Strona[]>(przykladoweStrony());
  protected readonly wybrana = signal<Strona | undefined>(undefined);
  protected readonly doUsuniecia = signal<Strona | undefined>(undefined);
  protected dane: DaneStrony = pusteDane();

  protected zapisz(form: NgForm) {
    const id = Math.max(0, ...this.strony().map(s => s.id)) + 1;
    this.strony.update(lista => [...lista, { id, ...this.dane }]);
    form.resetForm(pusteDane());
  }

  protected anuluj(form: NgForm) {
    form.resetForm(pusteDane());
  }

  protected pokazSzczegoly(strona: Strona) {
    this.doUsuniecia.set(undefined);
    this.wybrana.set(strona);
  }

  protected zapytajOUsuniecie(strona: Strona, event: Event) {
    event.stopPropagation();
    this.wybrana.set(undefined);
    this.doUsuniecia.set(strona);
  }

  protected usun() {
    const strona = this.doUsuniecia();
    if (strona) this.strony.update(lista => lista.filter(s => s.id !== strona.id));
    this.doUsuniecia.set(undefined);
  }
}
