import { Component, inject } from '@angular/core';
import { Zadanie15Counter } from '../../services/zadanie15-counter';

@Component({
  selector: 'app-zadanie15-controls',
  imports: [],
  templateUrl: './zadanie15-controls.html',
  styleUrl: './zadanie15-controls.css',
})
export class Zadanie15Controls {
  private readonly counterService = inject(Zadanie15Counter);

  protected modify(delta: number): void {
    this.counterService.changeValue(delta);
  }
}
