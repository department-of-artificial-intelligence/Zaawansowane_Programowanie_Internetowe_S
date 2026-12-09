import { Component } from '@angular/core';
import { Drugi } from './drugi/drugi';
import { ListaStron } from './lista-stron';
import { Galeria } from './galeria';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Drugi, ListaStron, Galeria], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  czyWidoczny = false;
  komunikatZwrotny = '';

  pokazDrugi() {
    this.czyWidoczny = true;
    this.komunikatZwrotny = '';
  }

  obsluzOdpowiedz(czyChceDalej: boolean) {
    this.czyWidoczny = false;
    if (czyChceDalej) {
      this.komunikatZwrotny = 'Cieszę się! Idźmy dalej!';
    } else {
      this.komunikatZwrotny = 'Przykro mi, że się męczysz!';
    }
  }
}
