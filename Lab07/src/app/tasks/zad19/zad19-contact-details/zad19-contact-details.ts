import { Component, effect, input, output, signal } from '@angular/core';
import { Contact } from '../zad19-models';
import { Zad19StarRating } from '../zad19-star-rating/zad19-star-rating';

@Component({
  selector: 'app-zad19-contact-details',
  imports: [Zad19StarRating],
  templateUrl: './zad19-contact-details.html',
  styleUrl: './zad19-contact-details.css'
})
export class Zad19ContactDetails {
  // zadanie19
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
    this.ratingChanged.emit(newRating);
  }

  protected resetRating() {
    this.contactRating.set(0);
    this.ratingChanged.emit(0);
  }

  protected close() {
    this.closed.emit();
  }
}