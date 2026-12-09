import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  ocena = signal(0);

  rate(numer: number) {
    this.ocena.set(numer);
  }

}