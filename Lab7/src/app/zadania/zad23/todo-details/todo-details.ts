import { Component, inject, input, output } from '@angular/core';
import { Todo } from '../../../model/todo';
import { TodoService } from '../../../services/todo.service';

// Details: szczegóły wybranego zadania
@Component({
  selector: 'app-todo-details',
  imports: [],
  template: `
    <div class="card">
      <div class="card-header">Szczegóły zadania</div>
      <div class="card-body">
        <h5 class="card-title">{{ todo().title }}</h5>
        <p class="mb-0">Status:
          <span class="badge" [class.text-bg-success]="todo().done" [class.text-bg-secondary]="!todo().done">
            {{ todo().done ? 'wykonane' : 'do zrobienia' }}
          </span>
        </p>
      </div>
      <div class="card-footer d-flex justify-content-end gap-2">
        <button class="btn btn-sm btn-primary" (click)="todoService.toggle(todo().id)">
          {{ todo().done ? 'Oznacz jako niewykonane' : 'Oznacz jako wykonane' }}
        </button>
        <button class="btn btn-sm btn-secondary" (click)="closed.emit()">Zamknij</button>
      </div>
    </div>
  `,
})
export class TodoDetails {
  protected readonly todoService = inject(TodoService);
  todo = input.required<Todo>();
  closed = output<void>();
}
