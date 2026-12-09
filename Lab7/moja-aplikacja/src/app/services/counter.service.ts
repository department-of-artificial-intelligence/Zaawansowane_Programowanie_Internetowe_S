import { Service, signal } from '@angular/core';

@Service()
export class CounterService {
  private valueSignal = signal(0);

  value = this.valueSignal.asReadonly();

  change(difference: number): void {
    this.valueSignal.update(v => v + difference);
  }
}
