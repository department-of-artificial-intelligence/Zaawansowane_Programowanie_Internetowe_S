import { Component } from '@angular/core';

@Component({
  selector: 'app-z1-home',
  template: `
    <h3>Strona główna</h3>
    <p>Witaj w aplikacji z zadania 1! Wybierz przycisk powyżej albo wpisz adres
      <code>/zadanie1/about</code> lub <code>/zadanie1/contact</code> w pasku przeglądarki.</p>
  `,
  styles: `h3 { font-weight: bold; margin-bottom: 4px; }`,
})
export class Home {}
