import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PagesService } from '../../zadanie2/pages.service';

// Szczegóły strony – /zadanie5/pages/:id/details
// Dzięki withComponentInputBinding() (app.config.ts) router sam przypisuje parametr trasy :id
// do wejścia o tej samej nazwie – nie potrzebujemy już ActivatedRoute, paramMap ani toSignal.
@Component({
  selector: 'app-z5-page-details',
  imports: [RouterLink],
  templateUrl: './page-details.html',
  styleUrl: './page-details.css',
})
export class PageDetails {
  private readonly pagesService = inject(PagesService);

  // parametry trasy są tekstem – numberAttribute zamienia '3' na 3
  readonly id = input.required({ transform: numberAttribute });

  // input() jest sygnałem, więc computed przelicza się po przejściu do innej strony
  protected readonly page = computed(() => this.pagesService.get(this.id()));
}
