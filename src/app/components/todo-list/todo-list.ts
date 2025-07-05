import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TodoItem } from '../todo-item/todo-item';
import { Todo } from '../../types/todo';
import { Button } from '../button/button';
import { TodoListState } from '../../services/todo-list-state';

@Component({
  selector: 'app-todo-list',
  imports: [TodoItem, Button],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoList {
  #service = inject(TodoListState);

  todos = this.#service.todos;
  loading = this.#service.loading;
  unfinishedTasks = computed(() => this.todos().filter((todo) => !todo.completed));

  constructor() {
    this.#service.getTodos();
  }

  addTodo() {
    this.#service.addTodo();
  }

  removeTodo(todo: Todo) {
    this.#service.removeTodo(todo);
  }

  completeTodo(todo: Todo) {
    this.#service.completeTodo(todo);
  }

  todoTrack(todo: Todo) {
    return `${todo.id}-${todo.completed}`;
  }
}
