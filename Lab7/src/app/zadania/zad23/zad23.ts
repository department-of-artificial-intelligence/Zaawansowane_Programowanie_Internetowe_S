import { Component, computed, inject, signal } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { TodoDetails } from './todo-details/todo-details';
import { TodoList } from './todo-list/todo-list';

@Component({
  selector: 'app-zad23',
  imports: [TodoList, TodoDetails],
  templateUrl: './zad23.html',
})
export class Zad23 {
  protected readonly todoService = inject(TodoService);
  protected readonly selectedId = signal<number | undefined>(undefined);
  protected readonly selected = computed(() => this.todoService.findById(this.selectedId()));

  // licznik wyliczany automatycznie z kolekcji w usłudze
  protected readonly summary = computed(() => {
    const todos = this.todoService.todos();
    return `Wykonano ${todos.filter(t => t.done).length} z ${todos.length} zadań`;
  });

  protected add(input: HTMLInputElement) {
    const title = input.value.trim();
    if (title) {
      this.todoService.add(title);
      input.value = '';
    }
  }
}
