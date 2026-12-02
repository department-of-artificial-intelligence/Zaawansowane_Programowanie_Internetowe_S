import { computed, Service, signal } from '@angular/core';
import { ZDJECIA } from '../model/zdjecie';

// Zadanie 17: tablica zdjęć i wybrane zdjęcie zarządzane w usłudze
@Service()
export class GaleriaService {
  readonly zdjecia = ZDJECIA;
  private wybranyIndeks = signal<number | undefined>(undefined);

  readonly indeks = this.wybranyIndeks.asReadonly();
  readonly wybrane = computed(() => {
    const i = this.wybranyIndeks();
    return i === undefined ? undefined : this.zdjecia[i];
  });
  readonly czyPierwsze = computed(() => this.wybranyIndeks() === 0);
  readonly czyOstatnie = computed(() => this.wybranyIndeks() === this.zdjecia.length - 1);

  wybierz(i: number): void {
    this.wybranyIndeks.set(i);
  }

  nastepne(): void {
    if (!this.czyOstatnie()) this.wybranyIndeks.update(i => (i ?? -1) + 1);
  }

  poprzednie(): void {
    if (!this.czyPierwsze()) this.wybranyIndeks.update(i => (i ?? 1) - 1);
  }
}
