import { Component, effect, inject, input, output, signal, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Zad18ContactService } from '../zad18-contact.service';
import { Zad18FirstLetter } from '../zad18-first-letter';
import { Contact, createGuid, Email, Sex } from '../zad18-models';

// zadanie18
interface ContactFormModel {
  firstName: string;
  lastName: string;
  email: string;
  emailCategory: string;
  sex: Sex | undefined;
  age: number | undefined;
}

@Component({
  selector: 'app-zad18-contact-form',
  imports: [FormsModule, Zad18FirstLetter],
  templateUrl: './zad18-contact-form.html',
  styleUrl: './zad18-contact-form.css'
})
export class Zad18ContactForm {
  // zadanie18
  protected contactService = inject(Zad18ContactService);
  private form = viewChild.required(NgForm);

  editedContact = input<Contact | undefined>(undefined);
  closed = output<Contact | undefined>();

  protected isModalShown = signal(false);

  protected model: ContactFormModel = {
    firstName: '',
    lastName: '',
    email: '',
    emailCategory: '',
    sex: undefined,
    age: undefined
  };

  constructor() {
    effect(() => {
      const current = this.editedContact();
      if (current) {
        this.model = {
          firstName: current.firstName,
          lastName: current.lastName,
          email: current.emails[0]?.value ?? '',
          emailCategory: current.emails[0]?.category.id ?? '',
          sex: current.sex,
          age: current.age
        };
      } else {
        this.model = {
          firstName: '',
          lastName: '',
          email: '',
          emailCategory: '',
          sex: undefined,
          age: undefined
        };
      }
    });
  }

  protected close() {
    if (this.form().dirty) {
      this.isModalShown.set(true);
    } else {
      this.closed.emit(undefined);
    }
  }

  protected submit(form: NgForm) {
    if (form.valid) {
      const selectedCategory =
        this.contactService.categories.find(c => c.id === this.model.emailCategory) ??
        this.contactService.categories[0];

      const existing = this.editedContact();
      const contactObj = new Contact(
        existing ? existing.id : createGuid(),
        this.model.firstName,
        this.model.lastName,
        this.model.sex === 'Male' ? 'Male' : 'Female',
        [new Email(this.model.email, selectedCategory)],
        this.model.age
      );

      if (existing) {
        this.contactService.updateContact(contactObj);
      } else {
        this.contactService.addContact(contactObj);
      }

      this.closed.emit(contactObj);
    } else {
      Object.keys(form.controls).forEach(key => form.controls[key].markAsDirty());
    }
  }

  protected cancelClose() {
    this.isModalShown.set(false);
  }

  protected confirmClose() {
    this.isModalShown.set(false);
    this.closed.emit(undefined);
  }
}