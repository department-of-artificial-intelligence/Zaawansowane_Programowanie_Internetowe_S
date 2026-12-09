import { Component, computed, inject } from '@angular/core';
import { TodoService } from '../services/todo.service';
import { TodoList } from './todo-list';

@Component({
  selector: 'app-task23',
  imports: [TodoList],
  templateUrl: './task23.html',
})
export class Task23 {
  private todoService = inject(TodoService);

  protected summary = computed(() => {
    const todos = this.todoService.todos();
    return `Wykonano ${todos.filter(t => t.done).length} z ${todos.length} zadań`;
  });
}
