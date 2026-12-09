import { Component, inject } from '@angular/core';
import { TodoService } from '../services/todo.service';

@Component({
  selector: 'app-todo-list',
  imports: [],
  templateUrl: './todo-list.html',
})
export class TodoList {
  protected todoService = inject(TodoService);
}
