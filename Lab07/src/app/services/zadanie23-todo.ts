import { Injectable, signal } from '@angular/core';

export interface TodoItem {
  id: number;
  title: string;
  done: boolean;
  description: string;
}

@Injectable({
  providedIn: 'root',
})
export class Zadanie23Todo {
  private readonly todosCollection = signal<TodoItem[]>([
    {
      id: 1,
      title: 'Powtórzyć komunikację input() i output()',
      done: true,
      description: 'Przećwiczyć przekazywanie danych z rodzica do dziecka oraz emitowanie zdarzeń w górę drzewa.',
    },
    {
      id: 2,
      title: 'Zaimplementować wzorzec master–details',
      done: true,
      description: 'Podzielić widok na listę obiektów oraz osobny komponent prezentujący szczegóły klikniętego elementu.',
    },
    {
      id: 3,
      title: 'Przenieść stan aplikacji do usługi',
      done: false,
      description: 'Zamknąć kolekcję w prywatnym sygnale wewnątrz usługi z dekoratorem @Injectable i udostępnić ją przez asReadonly().',
    },
    {
      id: 4,
      title: 'Użyć computed() do zliczania postępu',
      done: false,
      description: 'Wyliczyć automatycznie liczbę ukończonych zadań na podstawie aktualnego stanu kolekcji.',
    },
  ]);

  readonly todos = this.todosCollection.asReadonly();

  toggleDone(id: number): void {
    this.todosCollection.update((list) =>
      list.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  }
}
