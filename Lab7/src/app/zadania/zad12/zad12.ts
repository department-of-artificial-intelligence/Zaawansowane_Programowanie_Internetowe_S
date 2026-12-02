import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { przykladoweStrony, Strona } from '../../model/strona';
import { PotwierdzenieUsuniecia } from '../wspolne/potwierdzenie-usuniecia/potwierdzenie-usuniecia';
import { SzczegolyStrony } from '../wspolne/szczegoly-strony/szczegoly-strony';

type DaneStrony = Omit<Strona, 'id'>;
const pusteDane = (): DaneStrony => ({ nazwa: '', adres: '', opis: '' });

// Zadanie 11 + wszystkie pola wymagane, komunikaty o błędach
@Component({
  selector: 'app-zad12',
  imports: [FormsModule, SzczegolyStrony, PotwierdzenieUsuniecia],
  templateUrl: './zad12.html',
})
export class Zad12 {
  protected readonly strony = signal<Strona[]>(przykladoweStrony());
  protected readonly wybrana = signal<Strona | undefined>(undefined);
  protected readonly doUsuniecia = signal<Strona | undefined>(undefined);
  protected dane: DaneStrony = pusteDane();
  // id edytowanej strony; undefined = formularz dodaje nową stronę
  protected readonly edytowanaId = signal<number | undefined>(undefined);

  protected edytuj(strona: Strona, event: Event, form: NgForm) {
    event.stopPropagation();
    this.edytowanaId.set(strona.id);
    // kopia danych: zmiany w formularzu nie trafiają na listę przed zapisem
    form.resetForm({ nazwa: strona.nazwa, adres: strona.adres, opis: strona.opis });
  }

  protected zapisz(form: NgForm) {
    if (!form.valid) {
      // pokaż komunikaty także przy polach, których użytkownik nie dotknął
      Object.keys(form.controls).forEach(key => form.controls[key].markAsDirty());
      return;
    }
    const id = this.edytowanaId();
    if (id === undefined) {
      const noweId = Math.max(0, ...this.strony().map(s => s.id)) + 1;
      this.strony.update(lista => [...lista, { id: noweId, ...this.dane }]);
    } else {
      const zmieniona: Strona = { id, ...this.dane };
      this.strony.update(lista => lista.map(s => (s.id === id ? zmieniona : s)));
      if (this.wybrana()?.id === id) this.wybrana.set(zmieniona);
    }
    this.anuluj(form);
  }

  protected anuluj(form: NgForm) {
    this.edytowanaId.set(undefined);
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
