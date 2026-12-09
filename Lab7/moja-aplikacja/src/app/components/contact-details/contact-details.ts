import { Component, inject, input, output } from '@angular/core';
import { Contact } from '../../Model/contact';
import { ContactService } from '../../services/contact.service';
import { StarRating } from '../star-rating/star-rating';

@Component({
  selector: 'app-contact-details',
  imports: [StarRating],
  templateUrl: './contact-details.html',
})
export class ContactDetails {
  protected contactService = inject(ContactService);

  contact = input.required<Contact>();
  closed = output<void>();

  protected close() { this.closed.emit(); }
}
