import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Contacts } from '../../../services/contacts';

@Component({
  selector: 'app-contact-details',
  imports: [RouterLink],
  templateUrl: './contact-details.html',
  styleUrl: './contact-details.css',
})
export class ContactDetails {
  private readonly router = inject(Router);
  private readonly contactsService = inject(Contacts);

  id = input.required<string>();

  protected readonly contact = computed(() => {
    const numericId = Number(this.id());
    return Number.isNaN(numericId)
      ? undefined
      : this.contactsService.findById(numericId);
  });

  protected close(): void {
    this.router.navigateByUrl('/contacts');
  }
}
