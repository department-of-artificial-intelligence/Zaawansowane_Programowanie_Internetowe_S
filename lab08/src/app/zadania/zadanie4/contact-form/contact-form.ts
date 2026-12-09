import { Component, inject, OnInit, signal, viewChild } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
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

// Formularz kontaktu wyświetlany przez router pod dwoma adresami:
//   /zadanie4/contacts/create   – dodawanie (brak parametru :id)
//   /zadanie4/contacts/:id/edit – edycja kontaktu o podanym id
// Zamiast input()/output() z lab07 komponent sam odczytuje :id i po zakończeniu nawiguje dalej.
@Component({
  selector: 'app-z4-contact-form',
  imports: [FormsModule, FirstLetter, ConfirmDialog],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.css',
})
export class ContactForm implements OnInit {
  protected readonly contactService = inject(ContactService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  // edytowany kontakt; undefined = dodawanie nowego
  protected readonly contact = signal<Contact | undefined>(undefined);

  protected readonly form = viewChild.required(NgForm);
  protected readonly isModalShown = signal(false);

  private initialData: ContactFormData = createEmptyContact();
  protected data: ContactFormData = createEmptyContact();

  ngOnInit() {
    // formularz jest tworzony od nowa przy każdym wejściu na trasę, więc wystarczy snapshot
    const id = this.route.snapshot.paramMap.get('id');
    if (id !== null) {
      const contact = this.contactService.findById(id);
      if (!contact) {
        // edycja nieistniejącego kontaktu – wracamy do listy
        this.router.navigateByUrl('/zadanie4/contacts');
        return;
      }
      this.contact.set(contact);
    }
    const c = this.contact();
    this.initialData = c ? toFormData(c) : createEmptyContact();
    this.data = { ...this.initialData };
  }

  protected showError(field: NgModel, f: NgForm): boolean {
    return !!field.invalid && (!!field.dirty || f.submitted);
  }

  protected clearForm() {
    this.data = { ...this.initialData };
    this.form().resetForm(this.data);
  }

  protected submit() {
    if (this.form().invalid) {
      return;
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
      this.leave(existing.id);
    } else {
      const contact = new Contact(createGuid(), this.data.firstName, this.data.lastName, this.data.sex!, [email], age);
      this.contactService.addContact(contact);
      // po dodaniu pokazujemy szczegóły nowego kontaktu
      this.leave(contact.id);
    }
  }

  // pytamy o potwierdzenie tylko, gdy użytkownik coś zmienił
  protected close() {
    if (this.form().dirty) {
      this.isModalShown.set(true);
    } else {
      this.leave(this.contact()?.id);
    }
  }

  protected closeDecided(confirmed: boolean) {
    this.isModalShown.set(false);
    if (confirmed) {
      this.leave(this.contact()?.id);
    }
  }

  // wyjście z formularza: do szczegółów kontaktu albo (przy anulowanym dodawaniu) do samej listy
  private leave(id: string | undefined) {
    if (id) {
      this.router.navigate(['/zadanie4/contacts', id]);
    } else {
      this.router.navigateByUrl('/zadanie4/contacts');
    }
  }
}
