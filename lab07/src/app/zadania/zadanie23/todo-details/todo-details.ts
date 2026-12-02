import { Component, inject, input, output } from '@angular/core';
import { Todo, TodoService } from '../todo.service';

@Component({
  selector: 'app-z23-todo-details',
  template: `
    <div class="card">
      <h3>{{ todo().title }}</h3>
      <p>Status: <strong>{{ todo().done ? 'wykonane' : 'do zrobienia' }}</strong></p>
      <button (click)="todoService.toggle(todo().id)">
        {{ todo().done ? 'Oznacz jako niewykonane' : 'Oznacz jako wykonane' }}
      </button>
      <button (click)="closed.emit()">Zamknij</button>
    </div>
  `,
  styles: `
    .card { border: 1px solid #ccc; border-radius: 6px; padding: 10px 12px; background: #fafafa; }
    h3 { font-size: 18px; font-weight: bold; }
  `,
})
export class Z23TodoDetails {
  protected readonly todoService = inject(TodoService);
  readonly todo = input.required<Todo>();
  readonly closed = output<void>();
}
