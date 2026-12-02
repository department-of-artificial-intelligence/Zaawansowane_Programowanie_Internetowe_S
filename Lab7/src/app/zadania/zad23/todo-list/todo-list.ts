import { Component, inject, input, output } from '@angular/core';
import { TodoService } from '../../../services/todo.service';

// Master: lista zadań z możliwością oznaczenia jako wykonane
@Component({
  selector: 'app-todo-list',
  imports: [],
  template: `
    <ul class="list-group">
      @for (todo of todoService.todos(); track todo.id) {
        <li class="list-group-item d-flex align-items-center gap-2"
            [class.active]="todo.id === selectedId()" role="button" (click)="selected.emit(todo.id)">
          <input class="form-check-input mt-0" type="checkbox" [checked]="todo.done"
                 (click)="$event.stopPropagation()" (change)="todoService.toggle(todo.id)" />
          <span [class.text-decoration-line-through]="todo.done">{{ todo.title }}</span>
        </li>
      } @empty {
        <li class="list-group-item text-muted">Brak zadań</li>
      }
    </ul>
  `,
})
export class TodoList {
  protected readonly todoService = inject(TodoService);
  selectedId = input<number | undefined>(undefined);
  selected = output<number>();
}
