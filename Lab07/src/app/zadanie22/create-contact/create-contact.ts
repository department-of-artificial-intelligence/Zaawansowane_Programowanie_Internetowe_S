import { Component, output, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

export type Sex = 'Female' | 'Male';

export interface CreatedContactData {
  firstName: string;
  lastName: string;
  sex: Sex;
  email: string;
  emailCategory: string;
  age: number | null;
}

interface EmailCategory {
  id: string;
  name: string;
}

interface NewContactForm {
  firstName: string;
  lastName: string;
  sex: Sex | '';
  email: string;
  emailCategory: string;
  age: number | null;
}

function createEmptyContact(): NewContactForm {
  return {
    firstName: '',
    lastName: '',
    sex: '',
    email: '',
    emailCategory: '',
    age: null,
  };
}

@Component({
  selector: 'app-create-contact',
  imports: [FormsModule],
  templateUrl: './create-contact.html',
  styleUrl: './create-contact.css',
})
export class CreateContact {
  protected readonly form = viewChild.required(NgForm);

  contactCreated = output<CreatedContactData>();

  protected readonly categories: EmailCategory[] = [
    { id: 'private', name: 'Prywatne' },
    { id: 'work', name: 'Służbowe' },
  ];

  protected contact: NewContactForm = createEmptyContact();

  protected clearForm(): void {
    this.form().resetForm(createEmptyContact());
  }

  protected submit(): void {
    const currentForm = this.form();
    if (currentForm.invalid) {
      Object.keys(currentForm.controls).forEach((key) => {
        currentForm.controls[key].markAsDirty();
      });
      return;
    }

    const categoryName =
      this.categories.find((c) => c.id === this.contact.emailCategory)?.name ??
      'Prywatne';

    this.contactCreated.emit({
      firstName: this.contact.firstName.trim(),
      lastName: this.contact.lastName.trim(),
      sex: this.contact.sex === 'Male' ? 'Male' : 'Female',
      email: this.contact.email.trim(),
      emailCategory: categoryName,
      age: this.contact.age,
    });

    this.clearForm();
  }
}
