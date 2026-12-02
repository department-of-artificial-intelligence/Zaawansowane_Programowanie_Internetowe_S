import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-zad12',
  styleUrl: './zad12.css',
  templateUrl: './zad12.html',
})
export class Zad12 {
  protected readonly gwiazdki = [1, 2, 3, 4, 5];
  protected readonly ocena = signal(0);

  protected rate(numer: number) {
    this.ocena.set(numer);
  }
}
