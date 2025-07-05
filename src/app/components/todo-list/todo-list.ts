import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { TodoItem } from '../todo-item/todo-item';
import { TODOOOOOOOOS } from '../../constants/todos';
import { Todo } from '../../types/todo';
import { Button } from '../button/button';

@Component({
  selector: 'app-todo-list',
  imports: [TodoItem, Button],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoList {
  todos = signal(TODOOOOOOOOS);
  unfinishedTasks = computed(() => this.todos().filter((todo) => !todo.completed));
  #TodoId = Math.max(...TODOOOOOOOOS.map((todo) => todo.id)) + 1;

  addTodo() {
    this.todos.update((todos) => [
      ...todos,
      { id: this.#TodoId++, title: `New todo${this.#TodoId}`, completed: false },
    ]);
  }

  removeTodo(todo: Todo) {
    this.todos.update((todos) => todos.filter((t) => t.id !== todo.id));
  }

  completeTodo(todo: Todo) {
    this.todos.update((todos) =>
      todos.map((item) => (item.id === todo.id ? { ...item, completed: true } : { ...item })),
    );
  }

  todoTrack(todo: Todo) {
    return `${todo.id}-${todo.completed}`;
  }
}
