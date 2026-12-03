import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Zad23TodoDetails } from '../zad23-todo-details/zad23-todo-details';
import { Zad23TodoList } from '../zad23-todo-list/zad23-todo-list';
import { TodoItem, Zad23TodoService } from '../zad23-todo.service';

@Component({
  selector: 'app-zad23-container',
  imports: [FormsModule, Zad23TodoList, Zad23TodoDetails],
  templateUrl: './zad23-container.html',
  styleUrl: './zad23-container.css'
})
export class Zad23Container {
  // zadanie23
  protected todoService = inject(Zad23TodoService);
  protected selectedTodoId = signal<number | undefined>(undefined);

  protected newTitle = '';
  protected newDescription = '';

  protected progressLabel = computed(
    () => `Wykonano ${this.todoService.doneCount()} z ${this.todoService.totalCount()} zadań`
  );

  protected selectedTodo = computed(() => {
    const id = this.selectedTodoId();
    return id !== undefined ? this.todoService.todos().find(t => t.id === id) : undefined;
  });

  protected selectTodo(todo: TodoItem) {
    this.selectedTodoId.set(todo.id);
  }

  protected closeDetails() {
    this.selectedTodoId.set(undefined);
  }

  protected addNewTodo() {
    this.todoService.addTodo(this.newTitle, this.newDescription);
    this.newTitle = '';
    this.newDescription = '';
  }
}