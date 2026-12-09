import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ContactService } from '../contact.service';
import { StarRating } from '../star-rating/star-rating';

// Szczegóły kontaktu – /zadanie4/contacts/:id
// Edytuj / Usuń / Zamknij to teraz odnośniki do tras zamiast zdarzeń output()
@Component({
  selector: 'app-z4-contact-details',
  imports: [RouterLink, StarRating],
  templateUrl: './contact-details.html',
  styleUrl: './contact-details.css',
})
export class ContactDetails {
  private readonly contactService = inject(ContactService);
  private readonly route = inject(ActivatedRoute);

  private readonly id = toSignal(this.route.paramMap.pipe(map(params => params.get('id') ?? '')), {
    initialValue: '',
  });
  // findById czyta sygnał z kontaktami, więc szczegóły odświeżą się np. po zmianie oceny
  protected readonly contact = computed(() => this.contactService.findById(this.id()));
}
