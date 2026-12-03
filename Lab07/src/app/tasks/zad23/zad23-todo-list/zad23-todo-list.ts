import { Component, inject, input, output } from '@angular/core';
import { TodoItem, Zad23TodoService } from '../zad23-todo.service';

@Component({
  selector: 'app-zad23-todo-list',
  imports: [],
  templateUrl: './zad23-todo-list.html',
  styleUrl: './zad23-todo-list.css'
})
export class Zad23TodoList {
  // zadanie23
  protected todoService = inject(Zad23TodoService);

  selectedId = input<number | undefined>(undefined);
  todoSelected = output<TodoItem>();

  protected onSelect(todo: TodoItem) {
    this.todoSelected.emit(todo);
  }

  protected onToggle(id: number, event: Event) {
    event.stopPropagation();
    this.todoService.toggleDone(id);
  }
}