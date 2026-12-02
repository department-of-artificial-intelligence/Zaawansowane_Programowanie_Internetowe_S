import { Component, computed, signal } from '@angular/core';
import { ZDJECIA } from '../../model/zdjecie';

@Component({
  imports: [],
  selector: 'app-zad11',
  styleUrl: './zad11.css',
  templateUrl: './zad11.html',
})
export class Zad11 {
  protected readonly zdjecia = ZDJECIA;
  protected readonly indeks = signal(0);
  protected readonly aktualne = computed(() => this.zdjecia[this.indeks()]);
  protected readonly czyPierwsze = computed(() => this.indeks() === 0);
  protected readonly czyOstatnie = computed(() => this.indeks() === this.zdjecia.length - 1);

  protected poprzednie() {
    if (!this.czyPierwsze()) {
      this.indeks.update(i => i - 1);
    }
  }

  protected nastepne() {
    if (!this.czyOstatnie()) {
      this.indeks.update(i => i + 1);
    }
  }
}
