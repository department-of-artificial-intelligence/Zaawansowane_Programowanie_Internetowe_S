import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-zad04',
  styleUrl: './zad04.css',
  templateUrl: './zad04.html',
})
export class Zad04 {
  protected readonly text = signal('');
  protected readonly isBig = signal(false);
  protected readonly isGreen = signal(false);

  protected showName() { this.text.set('Miłosz Jakubczak'); }
  protected setBig() { this.isBig.update(v => !v); }
  protected setGreen() { this.isGreen.update(v => !v); }
}
