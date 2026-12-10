import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { Contacts, type Sex } from '../../../services/contacts';

@Component({
  selector: 'app-contact-create',
  imports: [FormsModule],
  templateUrl: './contact-create.html',
  styleUrl: './contact-create.css',
})
export class ContactCreate {
  private readonly contactsService = inject(Contacts);
  private readonly router = inject(Router);

  protected formModel = {
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    sex: 'Female' as Sex,
  };

  protected saveContact(form: NgForm): void {
    if (form.invalid) {
      Object.keys(form.controls).forEach((key) => {
        form.controls[key].markAsDirty();
      });
      return;
    }

    const created = this.contactsService.addContact({
      firstName: this.formModel.firstName.trim(),
      lastName: this.formModel.lastName.trim(),
      phone: this.formModel.phone.trim(),
      email: this.formModel.email.trim(),
      sex: this.formModel.sex,
    });

    this.router.navigate(['/contacts', created.id]);
  }

  protected cancel(): void {
    this.router.navigateByUrl('/contacts');
  }
}
