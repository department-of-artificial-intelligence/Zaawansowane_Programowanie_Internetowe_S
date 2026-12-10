import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { Contacts } from '../../../services/contacts';

@Component({
  selector: 'app-contact-delete',
  imports: [],
  templateUrl: './contact-delete.html',
  styleUrl: './contact-delete.css',
})
export class ContactDelete {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly contactsService = inject(Contacts);

  private readonly paramMap = toSignal(this.route.paramMap);

  protected readonly contact = computed(() => {
    const rawId = this.paramMap()?.get('id');
    const id = Number(rawId);
    return Number.isNaN(id) ? undefined : this.contactsService.findById(id);
  });

  protected confirmDelete(id: number): void {
    this.contactsService.deleteContact(id);
    this.router.navigateByUrl('/contacts');
  }

  protected cancel(): void {
    this.router.navigateByUrl('/contacts');
  }
}
