import { Component, effect, input, output, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

// zadanie12
export interface LinkItem {
  id: number;
  name: string;
  url: string;
  description: string;
}

@Component({
  selector: 'app-zad12-link-form',
  imports: [FormsModule],
  templateUrl: './zad12-link-form.html',
  styleUrl: './zad12-link-form.css'
})
export class Zad12LinkForm {
  // zadanie12
  editedLink = input<LinkItem | undefined>(undefined);
  private form = viewChild.required(NgForm);

  linkSaved = output<Omit<LinkItem, 'id'> & { id?: number }>();
  cancelled = output<void>();

  protected name = '';
  protected url = '';
  protected description = '';

  constructor() {
    effect(() => {
      const current = this.editedLink();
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
      this.linkSaved.emit({
        id: this.editedLink()?.id,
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
    this.resetState();
    this.cancelled.emit();
  }

  private resetState() {
    this.form().resetForm({
      name: '',
      url: '',
      description: ''
    });
  }
}