import { Component, computed, effect, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { createEmptyLink } from '../data';
import { Link } from '../Model/link';
import { LinksService } from '../services/links.service';

@Component({
  selector: 'app-service-link-form',
  imports: [FormsModule],
  templateUrl: '../task10/link-form.html',
})
export class ServiceLinkForm {
  private linksService = inject(LinksService);

  protected link: Link = createEmptyLink();
  protected isEdited = computed(() => this.linksService.edited() !== undefined);

  constructor() {
    effect(() => {
      const edited = this.linksService.edited();
      this.link = edited ? { ...edited } : createEmptyLink();
    });
  }

  protected save(form: NgForm) {
    if (form.valid) {
      this.linksService.save({ ...this.link });
      form.resetForm(createEmptyLink());
    }
    else {
      Object.keys(form.controls)
        .forEach(key => form.controls[key].markAsDirty());
    }
  }

  protected cancel(form: NgForm) {
    form.resetForm(createEmptyLink());
    this.linksService.cancelEdit();
  }
}
