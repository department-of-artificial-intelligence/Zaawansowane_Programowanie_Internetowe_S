import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-podglad',
  standalone: true,
  template: `
    <div style="text-align: center;">
      <h3>{{ zdjecie.tytul }}</h3>
      <img [src]="zdjecie.url" alt="Zdjęcie" style="max-width: 100%; height: 250px; object-fit: cover; border-radius: 6px;" />
      
      <!-- Przyciski z Zadania 7 -->
      <div style="margin-top: 15px;">
        <button (click)="zmien.emit(-1)">Poprzednie</button>
        <button (click)="zmien.emit(1)" style="margin-left: 10px;">Następne</button>
      </div>
    </div>
  `
})
export class Podglad {
  @Input() zdjecie: any;
  @Output() zmien = new EventEmitter<number>();
}
