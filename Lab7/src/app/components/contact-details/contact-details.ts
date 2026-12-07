import { Component, input, output } from '@angular/core';
import { Contact } from '../../Model/contact';

@Component({
  selector: 'app-contact-details',
  imports: [],
  templateUrl: './contact-details.html',
  styleUrl: './contact-details.css'
})
export class ContactDetails {
  contact = input.required<Contact>();
  closed = output<void>();

  protected close() {
    this.closed.emit();
  }
}