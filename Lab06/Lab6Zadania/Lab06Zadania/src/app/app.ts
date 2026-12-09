
import { Component } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgClass],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  imieNazwisko: string = '';

  duzyTekst: boolean = false;
  zielonyPrzekreslony: boolean = false;

  // zadanie 2
  /*
  aktywnaKlasa: string = '';
  zmienRozmiar() {
    this.aktywnaKlasa = 'duzy-tekst';
  }
  zmienKolor() {
    this.aktywnaKlasa = 'zielony-przekreslony';
  }
  */
  pokazDane() {
    this.imieNazwisko = 'Damian Pakosiński';
  }
  zmienRozmiar() {
    this.duzyTekst = !this.duzyTekst;
  }
  zmienKolor() {
    this.zielonyPrzekreslony = !this.zielonyPrzekreslony;
  }
}
