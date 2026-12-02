import { Component, inject } from '@angular/core';
import { CounterService } from '../counter.service';

// Licznik ±1 / ±2 z lab06 (zad. 8) – stan przeniesiony do usługi
@Component({
  selector: 'app-zadanie14',
  providers: [CounterService],
  templateUrl: './zadanie14.html',
  styleUrl: './zadanie14.css',
})
export class Zadanie14 {
  protected readonly counter = inject(CounterService);
}
