import { Component, output } from '@angular/core';

@Component({
  selector: 'app-zad2-second',
  imports: [],
  templateUrl: './zad2-second.html',
  styleUrl: './zad2-second.css',
})
export class Zad2Second {
  // zadanie2
  closed = output<void>();

  protected onClose() {
    this.closed.emit();
  }
}
