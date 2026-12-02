import { Component, computed, signal } from '@angular/core';
import { ZDJECIA } from '../../model/zdjecie';

@Component({
  imports: [],
  selector: 'app-zad09',
  styleUrl: './zad09.css',
  templateUrl: './zad09.html',
})
export class Zad09 {
  protected readonly zdjecia = ZDJECIA;
  protected readonly indeks = signal(0);
  protected readonly aktualne = computed(() => this.zdjecia[this.indeks()]);
  protected readonly komunikat = signal('');

  protected poprzednie() {
    if (this.indeks() === 0) {
      this.komunikat.set('To jest pierwsze zdjęcie – nie można wyświetlić wcześniejszego.');
      return;
    }
    this.indeks.update(i => i - 1);
    this.komunikat.set('');
  }

  protected nastepne() {
    if (this.indeks() === this.zdjecia.length - 1) {
      this.komunikat.set('To jest ostatnie zdjęcie – nie można wyświetlić następnego.');
      return;
    }
    this.indeks.update(i => i + 1);
    this.komunikat.set('');
  }
}
