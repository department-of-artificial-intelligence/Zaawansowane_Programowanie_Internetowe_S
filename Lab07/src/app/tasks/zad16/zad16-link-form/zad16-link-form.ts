import { Component, effect, inject, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Zad16LinksService } from '../zad16-links.service';

@Component({
  selector: 'app-zad16-link-form',
  imports: [FormsModule],
  templateUrl: './zad16-link-form.html',
  styleUrl: './zad16-link-form.css'
})
export class Zad16LinkForm {
  // zadanie16
  protected linksService = inject(Zad16LinksService);
  private form = viewChild.required(NgForm);

  protected name = '';
  protected url = '';
  protected description = '';

  constructor() {
    effect(() => {
      const current = this.linksService.editedLink();
      if (current) {
        this.name = current.name;
        this.url = current.url;
        this.description = current.description;
      } else {
        this.resetState();
      }
    });
  }

  protected save(form: NgForm) {
    if (form.valid) {
      this.linksService.saveLink({
        id: this.linksService.editedLink()?.id,
        name: this.name,
        url: this.url,
        description: this.description
      });
      this.resetState();
    } else {
      Object.keys(form.controls).forEach(key => form.controls[key].markAsDirty());
    }
  }

  protected cancel() {
    this.linksService.cancelEdit();
    this.resetState();
  }

  private resetState() {
    this.form().resetForm({
      name: '',
      url: '',
      description: ''
    });
  }
}