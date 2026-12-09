import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { PagesService } from './pages.service';

// Komponent nadrzędny zadania 2 – menu (lista / dodawanie) i miejsce na komponent wybrany przez router
@Component({
  selector: 'app-zadanie2',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <section>
      <h2>Zadania 2, 6, 7 (ulubione strony – routing i guardy)</h2>
      <ul class="notes">
        <li>2 – lista, dodawanie, szczegóły i usuwanie stron pod osobnymi adresami</li>
        <li>6 – guard CanActivate: /zadanie2/pages/99/remove (nieistniejąca strona) wraca do listy</li>
        <li>7 – guard CanDeactivate: wyjście z niezapisanego formularza dodawania wymaga potwierdzenia</li>
      </ul>
      <div class="menu">
        <button routerLink="/zadanie2/pages" routerLinkActive="active">Lista stron</button>
        <button routerLink="/zadanie2/add" routerLinkActive="active">Dodaj stronę</button>
        <span>Liczba stron: {{ pagesService.count() }}</span>
      </div>
      <router-outlet />
    </section>
  `,
  styles: `
    section { border: 1px solid #ccc; border-radius: 8px; padding: 12px 16px; }
    h2 { font-size: 20px; font-weight: bold; margin-bottom: 8px; }
    .notes { font-size: 14px; color: #555; margin: 0 0 8px 18px; list-style: disc; }
    .menu { display: flex; align-items: center; gap: 4px; margin-bottom: 8px; }
    .menu span { margin-left: auto; color: #555; }
  `,
})
export class Zadanie2 {
  protected readonly pagesService = inject(PagesService);
}
