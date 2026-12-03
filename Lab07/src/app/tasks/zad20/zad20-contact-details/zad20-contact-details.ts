import { Component, effect, input, output, signal } from '@angular/core';
import { Contact } from '../zad20-models';
import { Zad20StarRating } from '../zad20-star-rating/zad20-star-rating';

@Component({
  selector: 'app-zad20-contact-details',
  imports: [Zad20StarRating],
  templateUrl: './zad20-contact-details.html',
  styleUrl: './zad20-contact-details.css'
})
export class Zad20ContactDetails {
  // zadanie20
  contact = input.required<Contact>();
  closed = output<void>();
  ratingChanged = output<number>();

  protected contactRating = signal(0);

  constructor() {
    effect(() => {
      this.contactRating.set(this.contact().rating);
    });
  }

  protected onRatingChange(newRating: number) {
    if (this.contact().canEdit) {
      this.ratingChanged.emit(newRating);
    }
  }

  protected resetRating() {
    if (this.contact().canEdit) {
      this.contactRating.set(0);
      this.ratingChanged.emit(0);
    }
  }

  protected close() {
    this.closed.emit();
  }
}