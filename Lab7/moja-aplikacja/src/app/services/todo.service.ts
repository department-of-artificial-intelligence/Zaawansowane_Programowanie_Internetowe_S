import { Service, signal } from '@angular/core';

export type Todo = {
  id: number;
  title: string;
  done: boolean;
};

@Service()
export class TodoService {
  private todosCollection = signal<Todo[]>([
    { id: 1, title: 'Przeczytać opracowanie', done: false },
    { id: 2, title: 'Zrobić zadania z laboratorium', done: false },
    { id: 3, title: 'Przygotować się do wejściówki', done: false },
    { id: 4, title: 'Wysłać rozwiązanie', done: false },
  ]);

  todos = this.todosCollection.asReadonly();

  toggle(id: number): void {
    this.todosCollection.update(list =>
      list.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }
}
