import { Component, input, output } from '@angular/core';

// zadanie5
export interface WebLink {
  id: number;
  name: string;
  url: string;
  description: string;
}

@Component({
  selector: 'app-zad5-link-details',
  imports: [],
  templateUrl: './zad5-link-details.html',
  styleUrl: './zad5-link-details.css',
})
export class Zad5LinkDetails {
  // zadanie5
  link = input.required<WebLink>();
  closed = output<void>();

  protected onClose() {
    this.closed.emit();
  }
}
