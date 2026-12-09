import { Component, input, output } from '@angular/core';
import { Link } from '../Model/link';

@Component({
  selector: 'app-link-details',
  imports: [],
  templateUrl: './link-details.html',
})
export class LinkDetails {
  link = input.required<Link>();
  closed = output<void>();
}
