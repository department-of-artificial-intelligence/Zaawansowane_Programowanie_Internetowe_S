import { Component, computed, effect, input, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { createEmptyLink } from '../data';
import { Link } from '../Model/link';

@Component({
  selector: 'app-link-form',
  imports: [FormsModule],
  templateUrl: './link-form.html',
})
export class LinkForm {
  edited = input<Link>();
  saved = output<Link>();
  cancelled = output<void>();

  protected link: Link = createEmptyLink();
  protected isEdited = computed(() => this.edited() !== undefined);

  constructor() {
    effect(() => {
      const edited = this.edited();
      this.link = edited ? { ...edited } : createEmptyLink();
    });
  }

  protected save(form: NgForm) {
    if (form.valid) {
      this.saved.emit({ ...this.link });
      form.resetForm(createEmptyLink());
    }
    else {
      Object.keys(form.controls)
        .forEach(key => form.controls[key].markAsDirty());
    }
  }

  protected cancel(form: NgForm) {
    form.resetForm(createEmptyLink());
    this.cancelled.emit();
  }
}
