import { Component, effect, inject, input, signal } from '@angular/core';
import { type Contact, Zadanie20Contacts } from '../../services/zadanie20-contacts';
import { StarRating } from '../star-rating/star-rating';

@Component({
  selector: 'app-zadanie20-details',
  imports: [StarRating],
  templateUrl: './zadanie20-details.html',
  styleUrl: './zadanie20-details.css',
})
export class Zadanie20Details {
  private readonly contactsService = inject(Zadanie20Contacts);

  contact = input.required<Contact>();
  protected readonly ratingValue = signal<number>(0);

  constructor() {
    effect(() => {
      this.ratingValue.set(this.contact().rating);
    });
  }

  protected onRatingChange(newRating: number): void {
    if (!this.contact().canEdit) {
      return;
    }
    this.contactsService.updateRating(this.contact().id, newRating);
  }

  protected resetRating(): void {
    if (!this.contact().canEdit) {
      return;
    }
    this.ratingValue.set(0);
    this.contactsService.updateRating(this.contact().id, 0);
  }
}
