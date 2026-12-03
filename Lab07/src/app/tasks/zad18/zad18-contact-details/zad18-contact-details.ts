import { Component, input, output } from '@angular/core';
import { Contact } from '../zad18-models';

@Component({
  selector: 'app-zad18-contact-details',
  imports: [],
  templateUrl: './zad18-contact-details.html',
  styleUrl: './zad18-contact-details.css'
})
export class Zad18ContactDetails {
  // zadanie18
  contact = input.required<Contact>();

  closed = output<void>();
  editRequested = output<Contact>();
  deleteRequested = output<Contact>();

  protected close() {
    this.closed.emit();
  }

  protected edit() {
    this.editRequested.emit(this.contact());
  }

  protected remove() {
    this.deleteRequested.emit(this.contact());
  }
}