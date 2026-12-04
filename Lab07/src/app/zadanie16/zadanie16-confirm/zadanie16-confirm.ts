import { Component, inject, input, output } from '@angular/core';
import { type FavoriteLink, Zadanie16Links } from '../../services/zadanie16-links';

@Component({
  selector: 'app-zadanie16-confirm',
  imports: [],
  templateUrl: './zadanie16-confirm.html',
  styleUrl: './zadanie16-confirm.css',
})
export class Zadanie16Confirm {
  private readonly linksService = inject(Zadanie16Links);

  link = input.required<FavoriteLink>();
  closed = output<void>();

  protected confirmDelete(): void {
    this.linksService.deleteLink(this.link().id);
    this.closed.emit();
  }

  protected cancelDelete(): void {
    this.closed.emit();
  }
}
