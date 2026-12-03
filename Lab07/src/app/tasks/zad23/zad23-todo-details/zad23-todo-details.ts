import { Component, input, output } from '@angular/core';
import { TodoItem } from '../zad23-todo.service';

@Component({
  selector: 'app-zad23-todo-details',
  imports: [],
  templateUrl: './zad23-todo-details.html',
  styleUrl: './zad23-todo-details.css'
})
export class Zad23TodoDetails {
  // zadanie23
  todo = input.required<TodoItem>();
  closed = output<void>();
  toggled = output<number>();

  protected onClose() {
    this.closed.emit();
  }

  protected onToggle() {
    this.toggled.emit(this.todo().id);
  }
}