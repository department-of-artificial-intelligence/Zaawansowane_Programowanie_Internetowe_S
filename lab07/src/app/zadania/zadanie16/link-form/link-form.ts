import { Component, effect, inject, viewChild } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { Link } from '../../links';
import { LinksService } from '../links.service';

function createEmptyLink(): Link {
  return { name: '', url: '', description: '' };
}

@Component({
  selector: 'app-z16-link-form',
  imports: [FormsModule],
  templateUrl: './link-form.html',
  styleUrl: './link-form.css',
})
export class Z16LinkForm {
  protected readonly linksService = inject(LinksService);
  // opcjonalne: przy pierwszym uruchomieniu efektu widok może jeszcze nie istnieć
  protected readonly form = viewChild(NgForm);
  protected formData: Link = createEmptyLink();

  constructor() {
    // gdy lista zgłosi (przez usługę) chęć edycji, wczytujemy dane strony do formularza
    effect(() => {
      const edited = this.linksService.editedLink();
      this.formData = edited ? { ...edited } : createEmptyLink();
      this.form()?.resetForm(this.formData);
    });
  }

  protected showError(field: NgModel): boolean {
    return !!field.invalid && (!!field.dirty || !!field.touched || !!this.form()?.submitted);
  }

  protected save() {
    if (this.form()?.invalid) {
      return;
    }
    const saved = { ...this.formData };
    const edited = this.linksService.editedLink();
    if (edited) {
      this.linksService.update(edited, saved);
      this.linksService.stopEdit();
    } else {
      this.linksService.add(saved);
      this.form()?.resetForm(createEmptyLink());
    }
  }

  protected cancel() {
    this.linksService.stopEdit();
    this.form()?.resetForm(createEmptyLink());
  }
}
