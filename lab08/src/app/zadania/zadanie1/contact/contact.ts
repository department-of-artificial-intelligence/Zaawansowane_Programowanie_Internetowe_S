import { Component } from '@angular/core';

@Component({
  selector: 'app-z1-contact',
  template: `
    <h3>Kontakt</h3>
    <p>E-mail: <a href="mailto:kontakt@example.com">kontakt&#64;example.com</a></p>
    <p>Telefon: 123 456 789</p>
    <p>Adres: ul. Przykładowa 1, 42-200 Częstochowa</p>
  `,
  styles: `
    h3 { font-weight: bold; margin-bottom: 4px; }
    a { color: #1a4fd6; text-decoration: underline; }
  `,
})
export class Contact {}
