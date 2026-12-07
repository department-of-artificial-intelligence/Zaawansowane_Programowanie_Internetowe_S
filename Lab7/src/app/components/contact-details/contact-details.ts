import { Component, input, output, signal } from '@angular/core';
import { Contact } from '../../Model/contact';
import { Rating } from '../rating/rating';

@Component({
  selector: 'app-contact-details',
  imports: [Rating],
  templateUrl: './contact-details.html',
  styleUrl: './contact-details.css'
})
export class ContactDetails {
  contact = input.required<Contact>();
  closed = output<void>();

  protected contactRating = signal(0);

  protected close() {
    this.closed.emit();
  }

  protected resetRating() {
    this.contactRating.set(0);
  }
}