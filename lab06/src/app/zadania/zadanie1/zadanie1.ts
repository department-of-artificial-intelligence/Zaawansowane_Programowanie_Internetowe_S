import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-zadanie1',
  imports: [],
  templateUrl: './zadanie1.html',
  styleUrl: './zadanie1.css',
})
export class Zadanie1 {
  // tekst wyświetlany w paragrafie (na początku pusty)
  protected readonly text = signal('');

  protected showName() {
    this.text.set('Roman Melnyk');
  }
}
