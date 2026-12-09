import { Component } from '@angular/core';

@Component({
  selector: 'app-z1-about',
  template: `
    <h3>O nas</h3>
    <p>Aplikacja powstała na zajęciach z Zaawansowanego Programowania Internetowego
      jako przykład routingu w Angularze.</p>
    <ul>
      <li>Angular – komponenty samodzielne</li>
      <li>Router – trasy podrzędne i routerLink</li>
    </ul>
  `,
  styles: `
    h3 { font-weight: bold; margin-bottom: 4px; }
    ul { list-style: disc; margin-left: 18px; }
  `,
})
export class About {}
