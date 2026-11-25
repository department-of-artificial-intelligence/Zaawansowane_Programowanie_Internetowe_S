import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-zadanie4',
  imports: [],
  templateUrl: './zadanie4.html',
  styleUrl: './zadanie4.css',
})
export class Zadanie4 {
  protected readonly text = signal('');
  protected readonly pClass = signal({ big: false, green: false });

  protected showName() {
    this.text.set('Roman Melnyk');
  }

  // każde kliknięcie odwraca stan danego efektu
  protected toggleBig() {
    this.pClass.update(c => ({ ...c, big: !c.big }));
  }

  protected toggleGreen() {
    this.pClass.update(c => ({ ...c, green: !c.green }));
  }
}
