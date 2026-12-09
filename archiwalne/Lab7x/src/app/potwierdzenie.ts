import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Strona } from './strona.model';

@Component({
  selector: 'app-potwierdzenie',
  standalone: true,
  template: `
    <div style="border: 1px solid #dc3545; padding: 15px; margin-top: 15px; background: #ffebee;">
      <p>Czy na pewno chcesz usunąć stronę: <strong>{{ strona.nazwa }}</strong>?</p>
      <button (click)="decyzja.emit(true)" style="background: #dc3545; color: white;">Tak</button>
      <button (click)="decyzja.emit(false)" style="margin-left: 10px;">Nie</button>
    </div>
  `
})
export class Potwierdzenie {
  @Input() strona!: Strona;
  @Output() decyzja = new EventEmitter<boolean>();
}
