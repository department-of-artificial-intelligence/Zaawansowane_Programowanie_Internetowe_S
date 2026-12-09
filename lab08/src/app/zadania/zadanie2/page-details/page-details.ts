import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PagesService } from '../pages.service';

// Szczegóły strony – /zadanie2/pages/:id/details
@Component({
  selector: 'app-z2-page-details',
  imports: [RouterLink],
  templateUrl: './page-details.html',
  styleUrl: './page-details.css',
})
export class PageDetails {
  private readonly pagesService = inject(PagesService);
  private readonly route = inject(ActivatedRoute);

  // paramMap jest Observable – zamieniamy go na sygnał, aby reagować na zmianę :id bez odtwarzania komponentu
  private readonly id = toSignal(this.route.paramMap.pipe(map(params => Number(params.get('id')))));
  // get() czyta sygnał z listą stron, więc computed przelicza się także po jej zmianie
  protected readonly page = computed(() => this.pagesService.get(this.id() ?? 0));
}
