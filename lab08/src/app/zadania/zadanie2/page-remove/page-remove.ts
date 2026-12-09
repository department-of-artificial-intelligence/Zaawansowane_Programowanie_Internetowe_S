import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PagesService } from '../pages.service';

// Pytanie o usunięcie strony – /zadanie2/pages/:id/remove
@Component({
  selector: 'app-z2-page-remove',
  imports: [RouterLink],
  templateUrl: './page-remove.html',
  styleUrl: './page-remove.css',
})
export class PageRemove {
  private readonly pagesService = inject(PagesService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly id = toSignal(this.route.paramMap.pipe(map(params => Number(params.get('id')))));
  // get() czyta sygnał z listą stron, więc computed przelicza się także po jej zmianie
  protected readonly page = computed(() => this.pagesService.get(this.id() ?? 0));

  protected decide(confirmed: boolean) {
    const page = this.page();
    if (confirmed && page) {
      this.pagesService.remove(page.id);
      this.router.navigateByUrl('/zadanie2/pages');
    } else if (page) {
      // rezygnacja – wracamy do szczegółów usuwanej strony
      this.router.navigate(['/zadanie2/pages', page.id, 'details']);
    }
  }
}
