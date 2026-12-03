import { Component, effect, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

// zadanie11
export interface LinkItem {
  id: number;
  name: string;
  url: string;
  description: string;
}

@Component({
  selector: 'app-zad11-link-form',
  imports: [FormsModule],
  templateUrl: './zad11-link-form.html',
  styleUrl: './zad11-link-form.css'
})
export class Zad11LinkForm {
  // zadanie11
  editedLink = input<LinkItem | undefined>(undefined);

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
        this.clearForm();
      }
    });
  }

  protected save() {
    this.linkSaved.emit({
      id: this.editedLink()?.id,
      name: this.name,
      url: this.url,
      description: this.description
    });
    this.clearForm();
  }

  protected cancel() {
    this.clearForm();
    this.cancelled.emit();
  }

  private clearForm() {
    this.name = '';
    this.url = '';
    this.description = '';
  }
}