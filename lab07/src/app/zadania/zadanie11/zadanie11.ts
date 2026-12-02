import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { createLinks, Link } from '../links';

function createEmptyLink(): Link {
  return { name: '', url: '', description: '' };
}

// Zadanie 10 + edycja: przycisk "Edytuj" przenosi dane strony do formularza,
// "Zapisz" podmienia ją na liście zamiast dodawać nową
@Component({
  selector: 'app-zadanie11',
  imports: [FormsModule],
  templateUrl: './zadanie11.html',
  styleUrl: './zadanie11.css',
})
export class Zadanie11 {
  protected readonly links = signal<Link[]>(createLinks());
  protected formData: Link = createEmptyLink();
  // edytowana strona; undefined = tryb dodawania
  protected readonly editedLink = signal<Link | undefined>(undefined);

  protected edit(link: Link, form: NgForm) {
    this.editedLink.set(link);
    this.formData = { ...link }; // kopia – zmiany trafią na listę dopiero po "Zapisz"
    form.resetForm(this.formData);
  }

  protected save(form: NgForm) {
    const saved = { ...this.formData };
    const edited = this.editedLink();
    if (edited) {
      // nowa tablica (map), żeby signal wykrył zmianę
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
