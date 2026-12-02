import { Service, signal } from '@angular/core';

// Usługa przechowująca stan licznika (zadania 14 i 15).
// autoProvided: false – każde zadanie dostarcza własną instancję w "providers",
// dzięki czemu liczniki z zadań 14 i 15 są od siebie niezależne.
@Service({ autoProvided: false })
export class CounterService {
  private readonly counter = signal(0);

  // signal tylko do odczytu – pełni rolę "zdarzenia": każdy, kto go odczytuje
  // (np. widok komponentu), zostanie automatycznie powiadomiony o zmianie stanu
  readonly value = this.counter.asReadonly();

  // jedyny sposób modyfikacji stanu z zewnątrz
  change(delta: number) {
    this.counter.update(v => v + delta);
  }
}
