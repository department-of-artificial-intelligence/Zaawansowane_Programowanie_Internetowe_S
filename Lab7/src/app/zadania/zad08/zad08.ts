import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-zad08',
  imports: [FormsModule],
  template: `
    <input class="form-control mb-2" placeholder="Wpisz tekst" [(ngModel)]="tekst" />
    <p class="fs-5">{{ tekst }}</p>
  `,
})
export class Zad08 {
  // [(ngModel)] wymaga zwykłego pola, nie signalu (uwaga w rozdziale 7.2)
  protected tekst = '';
}
