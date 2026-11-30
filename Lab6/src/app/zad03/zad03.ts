import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-zad03',
  styleUrl: './zad03.css',
  templateUrl: './zad03.html',
})
export class Zad03 {
  protected readonly text = signal('');
  protected readonly isBig = signal(false);
  protected readonly isGreen = signal(false);

  protected showName() { this.text.set('Miłosz Jakubczak'); }
  protected setBig() { this.isBig.set(true); }
  protected setGreen() { this.isGreen.set(true); }
}
