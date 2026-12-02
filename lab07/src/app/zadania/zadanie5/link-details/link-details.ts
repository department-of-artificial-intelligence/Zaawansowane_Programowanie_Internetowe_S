import { Component, input, output } from '@angular/core';
import { Link } from '../../links';

@Component({
  selector: 'app-z5-link-details',
  templateUrl: './link-details.html',
  styleUrl: './link-details.css',
})
export class Z5LinkDetails {
  readonly link = input.required<Link>();
  readonly closed = output<void>();
  readonly deleteRequested = output<void>();

  protected close() {
    this.closed.emit();
  }

  protected requestDelete() {
    this.deleteRequested.emit();
  }
}
