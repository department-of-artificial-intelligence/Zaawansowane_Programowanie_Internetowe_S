import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Strona } from '../../../model/strona';
import { DaneStrony, StronyService } from '../../../services/strony.service';

const pusteDane = (): DaneStrony => ({ nazwa: '', adres: '', opis: '' });

// Lista z formularzem (jak w zadaniu 13), ale dane zmienia wyłącznie przez metody usługi
@Component({
  selector: 'app-lista-stron',
  imports: [FormsModule],
  templateUrl: './lista-stron.html',
})
export class ListaStron {
  protected readonly serwis = inject(StronyService);
  protected dane: DaneStrony = pusteDane();
  protected readonly edytowanaId = signal<number | undefined>(undefined);

  protected edytuj(strona: Strona, event: Event, form: NgForm) {
    event.stopPropagation();
    this.edytowanaId.set(strona.id);
    form.resetForm({ nazwa: strona.nazwa, adres: strona.adres, opis: strona.opis });
  }

  protected usun(strona: Strona, event: Event) {
    event.stopPropagation();
    this.serwis.zapytajOUsuniecie(strona.id);
  }

  protected zapisz(form: NgForm) {
    if (!form.valid) return;
    const id = this.edytowanaId();
    if (id === undefined) this.serwis.dodaj({ ...this.dane });
    else this.serwis.zmien(id, { ...this.dane });
    this.anuluj(form);
  }

  protected anuluj(form: NgForm) {
    this.edytowanaId.set(undefined);
    form.resetForm(pusteDane());
  }
}
