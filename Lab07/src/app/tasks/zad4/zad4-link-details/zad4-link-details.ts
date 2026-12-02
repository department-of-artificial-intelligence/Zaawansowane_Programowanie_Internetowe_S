import { Component, input, output } from '@angular/core';

// zadanie4
export interface WebPage {
  id: number;
  name: string;
  url: string;
  description: string;
}

@Component({
  selector: 'app-zad4-link-details',
  imports: [],
  templateUrl: './zad4-link-details.html',
  styleUrl: './zad4-link-details.css',
})
export class Zad4LinkDetails {
  // zadanie4
  page = input.required<WebPage>();
  closed = output<void>();

  protected onClose() {
    this.closed.emit();
  }
}
