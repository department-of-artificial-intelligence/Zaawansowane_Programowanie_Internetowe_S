
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  licznik: number = 0;

  zmienWartosc(wartosc :number){
    this.licznik += wartosc;
  }
}
