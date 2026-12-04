import { Component, inject } from '@angular/core';
import { Zadanie14Counter } from '../services/zadanie14-counter';

@Component({
  selector: 'app-zadanie14',
  imports: [],
  templateUrl: './zadanie14.html',
  styleUrl: './zadanie14.css',
})
export class Zadanie14 {
  protected readonly counterService = inject(Zadanie14Counter);

  protected modify(delta: number): void {
    this.counterService.changeValue(delta);
  }
}
