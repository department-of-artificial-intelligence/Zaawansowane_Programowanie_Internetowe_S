import { Component, signal } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { createLinks, Link } from '../links';

function createEmptyLink(): Link {
  return { name: '', url: '', description: '' };
}

// Zadanie 11 + walidacja: wszystkie pola są wymagane, przy pustym polu pokazujemy komunikat.
// Przycisk "Zapisz" jest zawsze aktywny – próba zapisu niepoprawnego formularza pokazuje wszystkie błędy.
@Component({
  selector: 'app-zadanie12',
  imports: [FormsModule],
  templateUrl: './zadanie12.html',
  styleUrl: './zadanie12.css',
})
export class Zadanie12 {
  protected readonly links = signal<Link[]>(createLinks());
  protected formData: Link = createEmptyLink();
  protected readonly editedLink = signal<Link | undefined>(undefined);

  // błąd pokazujemy dopiero, gdy użytkownik zmienił/opuścił pole albo próbował zapisać
  protected showError(field: NgModel, form: NgForm): boolean {
    return !!field.invalid && (!!field.dirty || !!field.touched || form.submitted);
  }

  protected edit(link: Link, form: NgForm) {
    this.editedLink.set(link);
    this.formData = { ...link };
    form.resetForm(this.formData);
  }

  protected save(form: NgForm) {
    if (form.invalid) {
      return; // form.submitted = true, więc komunikaty o błędach się pokażą
    }
    const saved = { ...this.formData };
    const edited = this.editedLink();
    if (edited) {
      this.links.update(list => list.map(l => (l === edited ? saved : l)));
    } else {
      this.links.update(list => [...list, saved]);
    }
    this.clear(form);
  }

  protected clear(form: NgForm) {
    this.editedLink.set(undefined);
    this.formData = createEmptyLink();
    form.resetForm(this.formData);
  }
}
