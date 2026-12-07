import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-zad02',
  styleUrl: './zad02.css',
  templateUrl: './zad02.html',
})
export class Zad02 {
  protected readonly text = signal('');
  protected readonly pClass = signal<string | undefined>(undefined);

  protected showName() { this.text.set('Miłosz Jakubczak'); }
  protected setBig() { this.pClass.set('big'); }
  protected setGreen() { this.pClass.set('green'); }
}
