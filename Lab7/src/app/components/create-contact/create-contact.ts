import { Component, inject, input, OnInit, output, signal, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Category, CATEGORIES } from '../../model/category';
import { Contact } from '../../model/contact';
import { Email } from '../../model/email';
import { createGuid } from '../../model/guid';
import { ContactService } from '../../services/contact.service';
import { FirstLetter } from '../../validators/first-letter';

type NewContact = Partial<Omit<Contact, 'id' | 'emails'>> & { email: string; emailCategory: string };

function createEmptyContact(): NewContact {
  return {
    firstName: '',
    lastName: '',
    email: '',
    emailCategory: '',
    sex: undefined,
    age: undefined,
  };
}

@Component({
  selector: 'app-create-contact',
  imports: [FormsModule, FirstLetter],
  templateUrl: './create-contact.html',
  styleUrl: './create-contact.css',
})
export class CreateContact implements OnInit {
  protected contactService = inject(ContactService);
  protected contact: NewContact = createEmptyContact();
  protected readonly categories: readonly Category[] = CATEGORIES;
  protected isModalShown = signal(false);
  protected submitError = signal('');

  // Zadania 18 i 22: dostęp do obiektu NgForm z kodu komponentu
  protected form = viewChild.required(NgForm);

  // Zadanie 18: gdy podany, formularz działa w trybie edycji tego kontaktu
  contactToEdit = input<Contact | undefined>(undefined);
  closed = output<void>();

  ngOnInit(): void {
    const edited = this.contactToEdit();
    if (edited) {
      this.contact = {
        firstName: edited.firstName,
        lastName: edited.lastName,
        sex: edited.sex,
        age: edited.age,
        email: edited.emails[0]?.value ?? '',
        emailCategory: edited.emails[0]?.category.id ?? '',
      };
    }
  }

  protected close() {
    if (this.form().dirty) {
      this.isModalShown.set(true);
    } else {
      this.closed.emit();
    }
  }

  // Zadanie 22: reset wszystkich pól formularza do wartości domyślnych
  protected clearForm() {
    this.form().resetForm(createEmptyContact());
    this.submitError.set('');
  }

  protected submit(form: NgForm) {
    if (!form.valid) {
      Object.keys(form.controls).forEach(key => form.controls[key].markAsDirty());
      return;
    }
    try {
      const contact = new Contact(
        this.contactToEdit()?.id ?? createGuid(),
        this.contact.firstName!,
        this.contact.lastName!,
        this.contact.sex === 'Male' ? 'Male' : 'Female',
        [new Email(this.contact.email, this.categories.find(c => c.id === this.contact.emailCategory)!)],
        Number(this.contact.age ?? 0),
      );
      if (this.contactToEdit()) {
        this.contactService.updateContact(contact);
      } else {
        this.contactService.addContact(contact);
      }
      this.closed.emit();
    } catch (e) {
      this.submitError.set((e as Error).message);
    }
  }

  protected cancelClose() {
    this.isModalShown.set(false);
  }

  protected confirmClose() {
    this.isModalShown.set(false);
    this.closed.emit();
  }
}
