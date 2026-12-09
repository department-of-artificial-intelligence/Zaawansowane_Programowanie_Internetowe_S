import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { ContactService } from '../contact.service';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

// Usuwanie kontaktu – /zadanie4/contacts/:id/remove
// Okno potwierdzenia jest teraz osobną trasą, więc można do niego wejść wpisując adres
@Component({
  selector: 'app-z4-contact-remove',
  imports: [ConfirmDialog],
  template: `
    @if (contact(); as contact) {
      <app-confirm-dialog title="Usuwanie kontaktu"
                          [message]="'Czy na pewno chcesz usunąć kontakt ' + contact.firstName + ' ' + contact.lastName + '?'"
                          (decided)="decided($event)" />
    } @else {
      <p class="hint">Nie znaleziono kontaktu o podanym identyfikatorze.</p>
    }
  `,
  styles: `.hint { color: #777; font-style: italic; }`,
})
export class ContactRemove {
  private readonly contactService = inject(ContactService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly id = toSignal(this.route.paramMap.pipe(map(params => params.get('id') ?? '')), {
    initialValue: '',
  });
  protected readonly contact = computed(() => this.contactService.findById(this.id()));

  protected decided(confirmed: boolean) {
    const id = this.id();
    if (confirmed) {
      this.contactService.removeContact(id);
      this.router.navigateByUrl('/zadanie4/contacts');
    } else {
      // rezygnacja – wracamy do szczegółów kontaktu
      this.router.navigate(['/zadanie4/contacts', id]);
    }
  }
}
