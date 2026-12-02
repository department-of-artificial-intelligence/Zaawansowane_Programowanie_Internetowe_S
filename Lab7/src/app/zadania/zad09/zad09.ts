import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

// Oba pola połączone z tą samą właściwością - zmiana w jednym od razu widoczna w drugim
@Component({
  selector: 'app-zad09',
  imports: [FormsModule],
  template: `
    <input class="form-control mb-2" placeholder="Pole 1" [(ngModel)]="tekst" />
    <input class="form-control" placeholder="Pole 2" [(ngModel)]="tekst" />
  `,
})
export class Zad09 {
  protected tekst = '';
}
