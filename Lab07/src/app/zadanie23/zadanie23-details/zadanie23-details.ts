import { Component, input, output } from '@angular/core';
import type { TodoItem } from '../../services/zadanie23-todo';

@Component({
  selector: 'app-zadanie23-details',
  imports: [],
  templateUrl: './zadanie23-details.html',
  styleUrl: './zadanie23-details.css',
})
export class Zadanie23Details {
  task = input.required<TodoItem>();
  closed = output<void>();

  protected close(): void {
    this.closed.emit();
  }
}
