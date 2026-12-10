import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Contacts, type Sex } from '../../../services/contacts';

@Component({
  selector: 'app-contact-edit',
  imports: [FormsModule],
  templateUrl: './contact-edit.html',
  styleUrl: './contact-edit.css',
})
export class ContactEdit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly contactsService = inject(Contacts);

  private readonly paramMap = toSignal(this.route.paramMap);

  protected readonly contact = computed(() => {
    const rawId = this.paramMap()?.get('id');
    const id = Number(rawId);
    return Number.isNaN(id) ? undefined : this.contactsService.findById(id);
  });

  protected formModel = {
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    sex: 'Female' as Sex,
  };

  constructor() {
    effect(() => {
      const current = this.contact();
      if (current) {
        this.formModel = {
          firstName: current.firstName,
          lastName: current.lastName,
          phone: current.phone,
          email: current.email,
          sex: current.sex,
        };
      }
    });
  }

  protected saveChanges(form: NgForm, id: number): void {
    if (form.invalid) {
      Object.keys(form.controls).forEach((key) => {
        form.controls[key].markAsDirty();
      });
      return;
    }

    this.contactsService.updateContact({
      id,
      firstName: this.formModel.firstName.trim(),
      lastName: this.formModel.lastName.trim(),
      phone: this.formModel.phone.trim(),
      email: this.formModel.email.trim(),
      sex: this.formModel.sex,
    });

    this.router.navigate(['/contacts', id]);
  }

  protected cancel(id?: number): void {
    if (id !== undefined) {
      this.router.navigate(['/contacts', id]);
    } else {
      this.router.navigateByUrl('/contacts');
    }
  }
}
