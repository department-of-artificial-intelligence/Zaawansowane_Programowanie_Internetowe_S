import { Component, effect, inject, input, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { type Contact, Zadanie18Contacts } from '../../services/zadanie18-contacts';

@Component({
  selector: 'app-zadanie18-form',
  imports: [FormsModule],
  templateUrl: './zadanie18-form.html',
  styleUrl: './zadanie18-form.css',
})
export class Zadanie18Form {
  private readonly contactsService = inject(Zadanie18Contacts);

  contactToEdit = input<Contact | null>(null);
  formClosed = output<void>();

  protected formModel = {
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
  };

  constructor() {
    effect(() => {
      const edited = this.contactToEdit();
      if (edited) {
        this.formModel = {
          firstName: edited.firstName,
          lastName: edited.lastName,
          phone: edited.phone,
          email: edited.email,
        };
      } else {
        this.formModel = {
          firstName: '',
          lastName: '',
          phone: '',
          email: '',
        };
      }
    });
  }

  protected saveContact(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    const edited = this.contactToEdit();
    const payload = {
      firstName: this.formModel.firstName.trim(),
      lastName: this.formModel.lastName.trim(),
      phone: this.formModel.phone.trim(),
      email: this.formModel.email.trim(),
    };

    if (edited) {
      this.contactsService.updateContact({
        id: edited.id,
        ...payload,
      });
    } else {
      this.contactsService.addContact(payload);
    }

    this.resetAndClose(form);
  }

  protected cancel(form: NgForm): void {
    this.resetAndClose(form);
  }

  private resetAndClose(form: NgForm): void {
    form.resetForm({
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
    });
    this.formClosed.emit();
  }
}
