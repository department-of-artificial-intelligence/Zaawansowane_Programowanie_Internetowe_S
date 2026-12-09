import { Component, inject } from '@angular/core';
import { CounterService } from '../services/counter.service';

@Component({
  selector: 'app-task14',
  imports: [],
  providers: [CounterService],
  templateUrl: './task14.html',
})
export class Task14 {
  protected counter = inject(CounterService);
}
