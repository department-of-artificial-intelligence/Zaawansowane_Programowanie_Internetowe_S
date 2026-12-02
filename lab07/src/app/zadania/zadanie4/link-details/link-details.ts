import { Component, input, output } from '@angular/core';
import { Link } from '../../links';

// Drugi komponent – szczegóły wybranej strony
@Component({
  selector: 'app-z4-link-details',
  templateUrl: './link-details.html',
  styleUrl: './link-details.css',
})
export class Z4LinkDetails {
  readonly link = input.required<Link>();
  readonly closed = output<void>();

  protected close() {
    this.closed.emit();
  }
}
