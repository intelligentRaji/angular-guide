import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TodoItem } from './ui/todo-item/todo-item';
import { TodoListState } from './todo-list-state';
import { Todo } from './types/todo';
import { Button } from '@ui/button/button';

@Component({
  selector: 'app-todo-list',
  imports: [TodoItem, Button],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [TodoListState],
})
export class TodoList {
  readonly #state = inject(TodoListState);

  readonly todos = this.#state.todos;
  readonly unfinishedTasks = computed(() => this.todos.value().filter((todo) => !todo.completed));

  addTodo() {
    this.#state.addTodo();
  }

  removeTodo(todo: Todo) {
    this.#state.removeTodo(todo);
  }

  completeTodo(todo: Todo) {
    this.#state.completeTodo(todo);
  }

  todoTrack(todo: Todo) {
    return `${todo.id}-${todo.completed}`;
  }
}
