import { Component, signal } from '@angular/core';
import { KomunikatZamykany } from './komunikat-zamykany/komunikat-zamykany';

@Component({
  selector: 'app-zad02',
  imports: [KomunikatZamykany],
  template: `
    <button class="btn btn-primary mb-3" (click)="czyPokazany.set(true)">Pokaż komunikat</button>
    @if (czyPokazany()) {
      <app-komunikat-zamykany (zamknij)="ukryj()" />
    }
  `,
})
export class Zad02 {
  protected readonly czyPokazany = signal(false);

  protected ukryj() {
    this.czyPokazany.set(false);
  }
}
