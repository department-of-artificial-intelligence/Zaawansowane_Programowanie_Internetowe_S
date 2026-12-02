import { Component, signal } from '@angular/core';
import { Link, ULUBIONE_LINKI } from '../../model/link';

@Component({
  imports: [],
  selector: 'app-zad06',
  styleUrl: './zad06.css',
  templateUrl: './zad06.html',
})
export class Zad06 {
  protected readonly linki = ULUBIONE_LINKI;
  // wybór pojedynczy: zapamiętujemy tylko jeden adres
  protected readonly zaznaczony = signal<string | undefined>(undefined);

  protected wybierz(link: Link) {
    this.zaznaczony.set(link.adres);
  }
}
