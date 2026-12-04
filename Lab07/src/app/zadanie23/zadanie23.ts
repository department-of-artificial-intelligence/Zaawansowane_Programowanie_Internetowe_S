import { Component, computed, inject, signal } from '@angular/core';
import { type TodoItem, Zadanie23Todo } from '../services/zadanie23-todo';
import { Zadanie23List } from './zadanie23-list/zadanie23-list';
import { Zadanie23Details } from './zadanie23-details/zadanie23-details';

@Component({
  selector: 'app-zadanie23',
  imports: [Zadanie23List, Zadanie23Details],
  templateUrl: './zadanie23.html',
  styleUrl: './zadanie23.css',
})
export class Zadanie23 {
  private readonly todoService = inject(Zadanie23Todo);

  protected readonly selectedTaskId = signal<number | null>(null);

  protected readonly completedCount = computed(
    () => this.todoService.todos().filter((task) => task.done).length
  );

  protected readonly totalCount = computed(
    () => this.todoService.todos().length
  );

  protected readonly progressLabel = computed(
    () => `Wykonano ${this.completedCount()} z ${this.totalCount()} zadań`
  );

  protected readonly selectedTask = computed(() => {
    const id = this.selectedTaskId();
    return id !== null
      ? this.todoService.todos().find((task) => task.id === id)
      : undefined;
  });

  protected onSelectTask(task: TodoItem): void {
    this.selectedTaskId.set(task.id);
  }

  protected onDetailsClosed(): void {
    this.selectedTaskId.set(null);
  }
}
