import { Component } from '@angular/core';

// Komponent drugi (dziecko) – wyświetla dowolny komunikat
@Component({
  selector: 'app-z1-message',
  template: `<p class="message">Witaj! To jest komunikat z drugiego komponentu.</p>`,
  styles: `.message { margin-top: 8px; padding: 8px 12px; background: #e8f4ff; border-radius: 4px; }`,
})
export class Z1Message {}
