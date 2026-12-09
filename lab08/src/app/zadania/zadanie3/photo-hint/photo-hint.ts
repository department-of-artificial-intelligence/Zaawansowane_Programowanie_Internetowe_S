import { Component } from '@angular/core';

// Wyświetlany pod adresem /zadanie3, gdy żadne zdjęcie nie jest wybrane
@Component({
  selector: 'app-z3-photo-hint',
  template: `<p class="hint">Kliknij miniaturę, aby wyświetlić zdjęcie.</p>`,
  styles: `.hint { color: #777; font-style: italic; }`,
})
export class PhotoHint {}
