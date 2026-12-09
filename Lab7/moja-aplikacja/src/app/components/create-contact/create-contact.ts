import { Component, inject, input, OnInit, output, signal, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Category } from '../../Model/category';
import { Contact } from '../../Model/contact';
import { Email } from '../../Model/email';
import { createGuid } from '../../Model/guid';
import { FirstLetter } from '../../validators/first-letter';
import { ContactService } from '../../services/contact.service';

type NewContact = Partial<Omit<Contact, 'id' | 'emails'>> & { email: string, emailCategory: string };

function createEmptyContact(): NewContact {
  return (
    {
      firstName: "",
      lastName: "",
      email: "",
      emailCategory: "",
      sex: undefined,
      age: undefined
    }
  )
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

  protected form = viewChild.required(NgForm);
  editedContact = input<Contact>();
  closed = output<void>();
  protected categories: Category[] = [];
  protected isModalShown = signal(false);

  ngOnInit(): void {
    this.categories = [
      {id: createGuid(), name: "Prywatne"},
      {id: createGuid(), name: "Służbowe"},
    ]
    const edited = this.editedContact();
    if (edited) {
      this.contact = {
        firstName: edited.firstName,
        lastName: edited.lastName,
        sex: edited.sex,
        email: edited.emails[0].value,
        emailCategory: this.categories.find(c => c.name === edited.emails[0].category.name)?.id ?? "",
        age: edited.age
      };
    }
  }

  protected close() {
    if (this.form().dirty) {
      this.isModalShown.set(true);
    }
    else {
      this.closed.emit();
    }
  }

  protected clear() {
    this.form().resetForm(createEmptyContact());
  }

  protected submit(form: NgForm) {
    if (form.valid) {
      const edited = this.editedContact();
      const contact = new Contact(
        edited ? edited.id : createGuid(),
        this.contact.firstName!,
        this.contact.lastName!,
        this.contact.sex === "Male" ? "Male" : "Female",
        [new Email(
          this.contact.email,
          this.categories.find(c => this.contact.emailCategory === c.id)!
        )],
        this.contact.age!
      );
      if (edited) {
        this.contactService.updateContact(contact);
      }
      else {
        this.contactService.addContact(contact);
      }
      this.closed.emit();
    }
    else {
      Object.keys(form.controls)
        .forEach(key => form.controls[key].markAsDirty());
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
