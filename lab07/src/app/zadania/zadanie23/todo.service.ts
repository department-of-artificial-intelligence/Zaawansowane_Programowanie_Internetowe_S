import { computed, Service, signal } from '@angular/core';

export type Todo = {
  id: number;
  title: string;
  done: boolean;
};

@Service()
export class TodoService {
  private nextId = 4;
  private readonly todosCollection = signal<Todo[]>([
    { id: 1, title: 'Przeczytać instrukcję do lab 7', done: true },
    { id: 2, title: 'Zrobić zadania z formularzy', done: false },
    { id: 3, title: 'Zrobić zadania z usług', done: false },
  ]);

  readonly todos = this.todosCollection.asReadonly();
  readonly doneCount = computed(() => this.todosCollection().filter(t => t.done).length);
  readonly totalCount = computed(() => this.todosCollection().length);

  findById(id: number): Todo | undefined {
    return this.todosCollection().find(t => t.id === id);
  }

  add(title: string) {
    this.todosCollection.update(list => [...list, { id: this.nextId++, title, done: false }]);
  }

  toggle(id: number) {
    // niemutująca aktualizacja – nowa tablica i nowy obiekt zadania
    this.todosCollection.update(list => list.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  }
}
