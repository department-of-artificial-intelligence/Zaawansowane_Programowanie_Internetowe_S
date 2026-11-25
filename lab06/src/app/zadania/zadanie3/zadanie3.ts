import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-zadanie3',
  imports: [],
  templateUrl: './zadanie3.html',
  styleUrl: './zadanie3.css',
})
export class Zadanie3 {
  protected readonly text = signal('');
  // obiekt: nazwa klasy -> czy ma być przypisana; obie mogą być true jednocześnie
  protected readonly pClass = signal({ big: false, green: false });

  protected showName() {
    this.text.set('Roman Melnyk');
  }

  protected setBig() {
    this.pClass.update(c => ({ ...c, big: true }));
  }

  protected setGreen() {
    this.pClass.update(c => ({ ...c, green: true }));
  }
}
