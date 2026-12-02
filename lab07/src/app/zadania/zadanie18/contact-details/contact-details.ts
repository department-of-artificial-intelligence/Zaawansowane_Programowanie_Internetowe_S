import { Component, input, output } from '@angular/core';
import { Contact } from '../model/contact';
import { StarRating } from '../star-rating/star-rating';

@Component({
  selector: 'app-contact-details',
  imports: [StarRating],
  templateUrl: './contact-details.html',
  styleUrl: './contact-details.css',
})
export class ContactDetails {
  readonly contact = input.required<Contact>();
  readonly closed = output<void>();
  readonly editRequested = output<void>();
  readonly deleteRequested = output<void>();
}
