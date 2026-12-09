import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { PagesService } from '../zadanie2/pages.service';

// Zadanie 5 – lista stron z zadania 2 (ta sama usługa PagesService) i szczegóły wybranej strony.
// Różnica: komponent szczegółów dostaje :id przez input(), a nie przez ActivatedRoute.
@Component({
  selector: 'app-zadanie5',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <section>
      <h2>Zadanie 5 (szczegóły strony – parametr trasy przez input())</h2>
      <div class="layout">
        <ul>
          @for (page of pagesService.pages(); track page.id) {
            <li>
              <a [routerLink]="['/zadanie5/pages', page.id, 'details']" routerLinkActive="active">{{ page.name }}</a>
            </li>
          } @empty {
            <li class="hint">Lista stron jest pusta</li>
          }
        </ul>
        <div><router-outlet /></div>
      </div>
    </section>
  `,
  styles: `
    section { border: 1px solid #ccc; border-radius: 8px; padding: 12px 16px; }
    h2 { font-size: 20px; font-weight: bold; margin-bottom: 8px; }
    .layout { display: flex; gap: 16px; align-items: flex-start; }
    .layout > * { flex: 1; min-width: 0; }
    ul { list-style: none; padding: 0; margin: 0; }
    li a { display: block; padding: 4px 10px; border-radius: 4px; }
    li a:hover { background: #f3f3f3; }
    li a.active { background-color: gold; }
    .hint { color: #777; font-style: italic; }
  `,
})
export class Zadanie5 {
  protected readonly pagesService = inject(PagesService);
}
