import { Component, input, output } from '@angular/core';
import { Link } from '../link';

@Component({
  selector: 'app-zad04-szczegoly',
  imports: [],
  templateUrl: './zad04-szczegoly.html',
  styleUrl: './zad04-szczegoly.css'
})
export class Zad04Szczegoly {
  link = input.required<Link>();
  closed = output<void>();

  protected close() {
    this.closed.emit();
  }
}