import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

// zadanie10
export interface LinkItem {
  id: number;
  name: string;
  url: string;
  description: string;
}

@Component({
  selector: 'app-zad10-link-form',
  imports: [FormsModule],
  templateUrl: './zad10-link-form.html',
  styleUrl: './zad10-link-form.css'
})
export class Zad10LinkForm {
  // zadanie10
  protected name = '';
  protected url = '';
  protected description = '';

  linkSaved = output<Omit<LinkItem, 'id'>>();

  protected save() {
    this.linkSaved.emit({
      name: this.name,
      url: this.url,
      description: this.description
    });
    this.clearForm();
  }

  protected cancel() {
    this.clearForm();
  }

  private clearForm() {
    this.name = '';
    this.url = '';
    this.description = '';
  }
}