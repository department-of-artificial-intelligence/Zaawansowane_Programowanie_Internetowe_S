import { Component, inject, input, output } from '@angular/core';
import { TodoService } from '../todo.service';

@Component({
  selector: 'app-z23-todo-list',
  template: `
    <ul>
      @for (todo of todoService.todos(); track todo.id) {
        <li [class.selected]="todo.id === selectedId()" (click)="selected.emit(todo.id)">
          <input type="checkbox" [checked]="todo.done"
                 (click)="$event.stopPropagation()" (change)="todoService.toggle(todo.id)" />
          <span [class.done]="todo.done">{{ todo.title }}</span>
        </li>
      }
    </ul>
  `,
  styles: `
    ul { list-style: none; padding: 0; margin: 0; }
    li { display: flex; gap: 8px; align-items: center; padding: 4px 8px; border-radius: 4px; cursor: pointer; }
    li:hover { background: #f3f3f3; }
    li.selected { background: gold; }
    .done { text-decoration: line-through; color: #777; }
  `,
})
export class Z23TodoList {
  protected readonly todoService = inject(TodoService);
  readonly selectedId = input<number | undefined>(undefined);
  readonly selected = output<number>();
}
