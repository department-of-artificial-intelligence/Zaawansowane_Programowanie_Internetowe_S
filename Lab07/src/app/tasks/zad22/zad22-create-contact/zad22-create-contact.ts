import { Component, OnInit, output, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Zad22FirstLetter } from '../zad22-first-letter';

// zadanie22
export interface Category {
  id: number;
  name: string;
}

export interface NewContact {
  firstName: string;
  lastName: string;
  email: string;
  emailCategory: string;
  sex: 'Male' | 'Female' | undefined;
  age: number | undefined;
}

function createEmptyContact(): NewContact {
  return {
    firstName: '',
    lastName: '',
    email: '',
    emailCategory: '',
    sex: undefined,
    age: undefined
  };
}

@Component({
  selector: 'app-zad22-create-contact',
  imports: [FormsModule, Zad22FirstLetter],
  templateUrl: './zad22-create-contact.html',
  styleUrl: './zad22-create-contact.css'
})
export class Zad22CreateContact implements OnInit {
  // zadanie22
  protected form = viewChild.required(NgForm);
  protected contact: NewContact = createEmptyContact();
  protected categories: Category[] = [];

  contactCreated = output<NewContact>();

  ngOnInit(): void {
    this.categories = [
      { id: 1, name: 'Prywatne' },
      { id: 2, name: 'Służbowe' }
    ];
  }

  protected clearForm() {
    this.form().resetForm(createEmptyContact());
  }

  protected submit(form: NgForm) {
    if (form.valid) {
      this.contactCreated.emit({ ...this.contact });
      this.clearForm();
    } else {
      Object.keys(form.controls).forEach(key => form.controls[key].markAsDirty());
    }
  }
}