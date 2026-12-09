import { Component, inject } from '@angular/core';
import { CounterService } from '../services/counter.service';

@Component({
  selector: 'app-counter-display',
  imports: [],
  templateUrl: './counter-display.html',
})
export class CounterDisplay {
  protected counter = inject(CounterService);
}
