import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-zadanie2',
  imports: [],
  templateUrl: './zadanie2.html',
  styleUrl: './zadanie2.css',
})
export class Zadanie2 {
  protected readonly text = signal('');
  // tylko jedna klasa naraz -> efekty rozłączne
  protected readonly pClass = signal<string | undefined>(undefined);

  protected showName() {
    this.text.set('Roman Melnyk');
  }

  protected setBig() {
    this.pClass.set('big');
  }

  protected setGreen() {
    this.pClass.set('green');
  }
}
