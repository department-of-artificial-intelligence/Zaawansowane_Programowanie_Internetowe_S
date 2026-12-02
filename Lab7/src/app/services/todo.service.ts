import { Service, signal } from '@angular/core';
import { Todo } from '../model/todo';

@Service()
export class TodoService {
  private kolekcja = signal<Todo[]>([
    { id: 1, title: 'Przeczytać instrukcję do zajęć 7', done: true },
    { id: 2, title: 'Zrobić zadania z formularzy', done: false },
    { id: 3, title: 'Wysłać projekt na GitHuba', done: false },
  ]);
  readonly todos = this.kolekcja.asReadonly();

  add(title: string): void {
    const id = Math.max(0, ...this.kolekcja().map(t => t.id)) + 1;
    this.kolekcja.update(lista => [...lista, { id, title, done: false }]);
  }

  // nowy obiekt zadania i nowa tablica - signal wykryje zmianę
  toggle(id: number): void {
    this.kolekcja.update(lista => lista.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  findById(id: number | undefined): Todo | undefined {
    return this.kolekcja().find(t => t.id === id);
  }
}
