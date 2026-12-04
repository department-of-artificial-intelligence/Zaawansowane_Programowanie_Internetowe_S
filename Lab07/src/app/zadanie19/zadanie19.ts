import { Component, computed, inject, signal } from '@angular/core';
import { type Contact, Zadanie19Contacts } from '../services/zadanie19-contacts';
import { Zadanie19List } from './zadanie19-list/zadanie19-list';
import { StarRating } from './star-rating/star-rating';

@Component({
  selector: 'app-zadanie19',
  imports: [Zadanie19List, StarRating],
  templateUrl: './zadanie19.html',
  styleUrl: './zadanie19.css',
})
export class Zadanie19 {
  private readonly contactsService = inject(Zadanie19Contacts);

  protected readonly selectedContactId = signal<number | null>(null);
  protected readonly currentRating = signal<number>(0);

  protected readonly selectedContact = computed(() => {
    const id = this.selectedContactId();
    return id !== null
      ? this.contactsService.contacts().find((c) => c.id === id)
      : undefined;
  });

  protected onSelectContact(contact: Contact): void {
    this.selectedContactId.set(contact.id);
    this.currentRating.set(contact.rating);
  }

  protected onRatingChange(newRating: number): void {
    const id = this.selectedContactId();
    if (id !== null) {
      this.contactsService.updateRating(id, newRating);
    }
  }

  protected resetRating(): void {
    this.currentRating.set(0);
    this.onRatingChange(0);
  }
}
