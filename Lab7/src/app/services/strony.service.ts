import { computed, Service, signal } from '@angular/core';
import { przykladoweStrony, Strona } from '../model/strona';

export type DaneStrony = Omit<Strona, 'id'>;

// Zadanie 16: lista ulubionych stron przechowywana i zarządzana w usłudze
@Service()
export class StronyService {
  private kolekcja = signal<Strona[]>(przykladoweStrony());
  private wybranaId = signal<number | undefined>(undefined);
  private doUsunieciaId = signal<number | undefined>(undefined);

  readonly strony = this.kolekcja.asReadonly();
  readonly wybrana = computed(() => this.kolekcja().find(s => s.id === this.wybranaId()));
  readonly doUsuniecia = computed(() => this.kolekcja().find(s => s.id === this.doUsunieciaId()));

  dodaj(dane: DaneStrony): void {
    const id = Math.max(0, ...this.kolekcja().map(s => s.id)) + 1;
    this.kolekcja.update(lista => [...lista, { id, ...dane }]);
  }

  zmien(id: number, dane: DaneStrony): void {
    this.kolekcja.update(lista => lista.map(s => (s.id === id ? { id, ...dane } : s)));
  }

  wybierz(id: number | undefined): void {
    this.doUsunieciaId.set(undefined);   // szczegóły zastępują potwierdzenie
    this.wybranaId.set(id);
  }

  zapytajOUsuniecie(id: number | undefined): void {
    this.wybranaId.set(undefined);       // potwierdzenie zastępuje szczegóły
    this.doUsunieciaId.set(id);
  }

  potwierdzUsuniecie(): void {
    const id = this.doUsunieciaId();
    if (id !== undefined) {
      this.kolekcja.update(lista => lista.filter(s => s.id !== id));
    }
    this.doUsunieciaId.set(undefined);
  }
}
