import { computed, Injectable, signal } from '@angular/core';

// zadanie23
export interface TodoItem {
  id: number;
  title: string;
  description: string;
  done: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class Zad23TodoService {
  private todosCollection = signal<TodoItem[]>([
    {
      id: 1,
      title: 'Powtórzyć komunikację input() / output()',
      description: 'Przećwiczyć przekazywanie danych między komponentem rodzicem a dzieckiem.',
      done: true
    },
    {
      id: 2,
      title: 'Zbudować formularz z walidacją',
      description: 'Użyć FormsModule, ngModel oraz własnego walidatora.',
      done: false
    },
    {
      id: 3,
      title: 'Przenieść stan aplikacji do usługi',
      description: 'Wstrzyknąć usługę za pomocą funkcji inject() i oprzeć stan na signals.',
      done: false
    }
  ]);

  readonly todos = this.todosCollection.asReadonly();
  readonly totalCount = computed(() => this.todosCollection().length);
  readonly doneCount = computed(() => this.todosCollection().filter(t => t.done).length);

  toggleDone(id: number): void {
    this.todosCollection.update(list =>
      list.map(item => (item.id === id ? { ...item, done: !item.done } : item))
    );
  }

  addTodo(title: string, description: string): void {
    const trimmed = title.trim();
    if (!trimmed) {
      return;
    }
    const nextId =
      this.todosCollection().length > 0
        ? Math.max(...this.todosCollection().map(t => t.id)) + 1
        : 1;

    this.todosCollection.update(list => [
      ...list,
      {
        id: nextId,
        title: trimmed,
        description: description.trim() || 'Brak dodatkowego opisu.',
        done: false
      }
    ]);
  }
}