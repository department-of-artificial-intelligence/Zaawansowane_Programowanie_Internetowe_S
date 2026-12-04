import { Component, inject, input, output } from '@angular/core';
import { type TodoItem, Zadanie23Todo } from '../../services/zadanie23-todo';

@Component({
  selector: 'app-zadanie23-list',
  imports: [],
  templateUrl: './zadanie23-list.html',
  styleUrl: './zadanie23-list.css',
})
export class Zadanie23List {
  protected readonly todoService = inject(Zadanie23Todo);

  selectedTaskId = input<number | null>(null);
  selectTask = output<TodoItem>();

  protected onSelect(task: TodoItem): void {
    this.selectTask.emit(task);
  }

  protected onToggleDone(id: number, event: Event): void {
    event.stopPropagation();
    this.todoService.toggleDone(id);
  }
}
