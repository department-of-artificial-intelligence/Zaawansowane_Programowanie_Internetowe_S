import { Component, computed, signal } from '@angular/core';
import { ZDJECIA } from '../../model/zdjecie';
import { PodgladZNawigacja } from './podglad-z-nawigacja/podglad-z-nawigacja';

@Component({
  selector: 'app-zad07',
  imports: [PodgladZNawigacja],
  templateUrl: './zad07.html',
  styleUrl: '../galeria.css',
})
export class Zad07 {
  protected readonly zdjecia = ZDJECIA;
  // pamiętamy indeks, bo przyciski przesuwają wybór o jedno zdjęcie
  protected readonly indeks = signal<number | undefined>(undefined);
  protected readonly wybrane = computed(() => {
    const i = this.indeks();
    return i === undefined ? undefined : this.zdjecia[i];
  });

  protected wybierz(i: number) {
    this.indeks.set(i);
  }

  protected przesun(o: number) {
    this.indeks.update(i => Math.min(Math.max((i ?? 0) + o, 0), this.zdjecia.length - 1));
  }
}
