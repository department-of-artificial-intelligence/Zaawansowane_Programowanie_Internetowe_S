import { Service, signal } from '@angular/core';

// Zadania 14 i 15: stan licznika w usłudze.
// Rolę "zdarzenia" informującego o zmianie pełni signal tylko do odczytu:
// każdy komponent, który go odczyta w szablonie, odświeży się po zmianie wartości.
@Service()
export class LicznikService {
  private stan = signal(0);
  readonly wartosc = this.stan.asReadonly();

  zmien(o: number): void {
    this.stan.update(w => w + o);
  }
}
