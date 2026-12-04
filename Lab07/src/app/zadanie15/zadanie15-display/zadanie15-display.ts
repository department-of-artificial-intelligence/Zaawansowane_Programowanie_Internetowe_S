import { Component, inject } from '@angular/core';
import { Zadanie15Counter } from '../../services/zadanie15-counter';

@Component({
  selector: 'app-zadanie15-display',
  imports: [],
  templateUrl: './zadanie15-display.html',
  styleUrl: './zadanie15-display.css',
})
export class Zadanie15Display {
  protected readonly counterService = inject(Zadanie15Counter);
}
