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
  readonly #service = inject(TodoListState);

  readonly todos = this.#service.todos;
  readonly unfinishedTasks = computed(() => this.todos.value().filter((todo) => !todo.completed));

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
