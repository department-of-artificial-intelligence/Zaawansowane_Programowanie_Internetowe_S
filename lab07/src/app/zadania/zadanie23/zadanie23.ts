import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from './todo.service';
import { Z23TodoList } from './todo-list/todo-list';
import { Z23TodoDetails } from './todo-details/todo-details';

// Lista zadań wg wzorca master-details
@Component({
  selector: 'app-zadanie23',
  imports: [FormsModule, Z23TodoList, Z23TodoDetails],
  templateUrl: './zadanie23.html',
  styleUrl: './zadanie23.css',
})
export class Zadanie23 {
  protected readonly todoService = inject(TodoService);

  protected readonly summary = computed(
    () => `Wykonano ${this.todoService.doneCount()} z ${this.todoService.totalCount()} zadań`,
  );

  // pamiętamy id, nie obiekt – obiekt jest podmieniany przy każdej zmianie flagi done
  protected readonly selectedId = signal<number | undefined>(undefined);
  protected readonly selectedTodo = computed(() => {
    const id = this.selectedId();
    return id === undefined ? undefined : this.todoService.findById(id);
  });

  protected newTitle = '';

  protected add() {
    const title = this.newTitle.trim();
    if (title) {
      this.todoService.add(title);
      this.newTitle = '';
    }
  }
}
