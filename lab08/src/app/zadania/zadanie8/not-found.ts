import { Component, inject, RESPONSE_INIT } from '@angular/core';
import { RouterLink } from '@angular/router';

// Zadanie 8 – komponent dla trasy '**' (każdy nieznany adres)
@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section>
      <h2>Zadanie 8 (nieznany adres)</h2>
      <p class="message">Nie znaleziono strony o podanym adresie</p>
      <a routerLink="/">Wróć do strony głównej</a>
    </section>
  `,
  styles: `
    section { border: 1px solid #e0b100; border-radius: 8px; padding: 12px 16px; background: #fff7d6; }
    h2 { font-size: 20px; font-weight: bold; margin-bottom: 8px; }
    .message { font-size: 18px; margin-bottom: 8px; }
    a { color: #1a4fd6; text-decoration: underline; }
  `,
})
export class NotFound {
  constructor() {
    // przy renderowaniu na serwerze (SSR) odsyłamy przeglądarce kod 404 zamiast 200;
    // w przeglądarce RESPONSE_INIT nie istnieje, więc nic się nie dzieje
    const response = inject(RESPONSE_INIT, { optional: true });
    if (response) {
      response.status = 404;
    }
  }
}
