import { Component, signal } from '@angular/core';
import { Link, ULUBIONE_LINKI } from '../../model/link';

@Component({
  imports: [],
  selector: 'app-zad05',
  styleUrl: './zad05.css',
  templateUrl: './zad05.html',
})
export class Zad05 {
  protected readonly linki = ULUBIONE_LINKI;
  // wybór wielokrotny: zbiór adresów zaznaczonych linków
  protected readonly zaznaczone = signal<ReadonlySet<string>>(new Set());

  protected przelacz(link: Link) {
    this.zaznaczone.update(zbior => {
      const nowy = new Set(zbior);   // nowy obiekt, żeby signal zauważył zmianę
      if (nowy.has(link.adres)) {
        nowy.delete(link.adres);
      } else {
        nowy.add(link.adres);
      }
      return nowy;
    });
  }
}
