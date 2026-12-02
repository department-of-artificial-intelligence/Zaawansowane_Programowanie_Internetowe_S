import { Component, inject, input, OnInit, output, signal, viewChild } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { Contact, createGuid, Email, type Sex } from '../model/contact';
import { ContactService } from '../contact.service';
import { FirstLetter } from '../validators/first-letter';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

type ContactFormData = {
  firstName: string;
  lastName: string;
  sex: Sex | undefined;
  email: string;
  emailCategory: string;
  age: number | undefined;
};

function createEmptyContact(): ContactFormData {
  return { firstName: '', lastName: '', sex: undefined, email: '', emailCategory: '', age: undefined };
}

function toFormData(c: Contact): ContactFormData {
  return {
    firstName: c.firstName,
    lastName: c.lastName,
    sex: c.sex,
    email: c.emails[0]?.value ?? '',
    emailCategory: c.emails[0]?.category.id ?? '',
    age: c.age,
  };
}

// Formularz dodawania (bez "contact") i edycji (z "contact") kontaktu – zadanie 18
@Component({
  selector: 'app-contact-form',
  imports: [FormsModule, FirstLetter, ConfirmDialog],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.css',
})
export class ContactForm implements OnInit {
  protected readonly contactService = inject(ContactService);

  // edytowany kontakt; undefined = dodawanie nowego
  readonly contact = input<Contact | undefined>(undefined);
  readonly closed = output<void>();

  protected readonly form = viewChild.required(NgForm);
  protected readonly isModalShown = signal(false);

  // wartości domyślne formularza: puste przy dodawaniu, dane kontaktu przy edycji
  private initialData: ContactFormData = createEmptyContact();
  protected data: ContactFormData = createEmptyContact();

  ngOnInit() {
    const c = this.contact();
    this.initialData = c ? toFormData(c) : createEmptyContact();
    this.data = { ...this.initialData };
  }

  // formularz przekazujemy z szablonu (#f) – viewChild nie jest jeszcze gotowy podczas pierwszego renderowania
  protected showError(field: NgModel, f: NgForm): boolean {
    return !!field.invalid && (!!field.dirty || f.submitted);
  }

  // zadanie 22 – reset wszystkich pól do wartości domyślnych za pomocą NgForm.resetForm()
  protected clearForm() {
    this.data = { ...this.initialData };
    this.form().resetForm(this.data);
  }

  protected submit() {
    if (this.form().invalid) {
      return; // form.submitted = true → pokażą się wszystkie komunikaty o błędach
    }
    const category = this.contactService.categories.find(c => c.id === this.data.emailCategory)!;
    const email = new Email(this.data.email, category);
    const existing = this.contact();
    const age = this.data.age ?? undefined;

    if (existing) {
      this.contactService.updateContact(
        new Contact(existing.id, this.data.firstName, this.data.lastName, this.data.sex!,
          [email, ...existing.emails.slice(1)], age, existing.rating),
      );
    } else {
      this.contactService.addContact(
        new Contact(createGuid(), this.data.firstName, this.data.lastName, this.data.sex!, [email], age),
      );
    }
    this.closed.emit();
  }

  // pytamy o potwierdzenie tylko, gdy użytkownik coś zmienił
  protected close() {
    if (this.form().dirty) {
      this.isModalShown.set(true);
    } else {
      this.closed.emit();
    }
  }

  protected closeDecided(confirmed: boolean) {
    this.isModalShown.set(false);
    if (confirmed) {
      this.closed.emit();
    }
  }
}
