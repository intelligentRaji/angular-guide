import { Injectable, signal } from '@angular/core';
import { TODOOOOOOOOS } from '../constants/todos';
import { Todo } from '../types/todo';

@Injectable({
  providedIn: 'root',
})
export class TodoListState {
  #todoId = 0;

  loading = signal(false);
  todos = signal<Todo[]>([]);

  async getTodos() {
    this.loading.set(true);

    await new Promise((resolve) => setTimeout(resolve, 3000));
    this.todos.set(TODOOOOOOOOS);
    this.#todoId = TODOOOOOOOOS.length + 1;

    this.loading.set(false);
  }

  addTodo() {
    this.todos.update((todos) => [
      ...todos,
      { id: this.#todoId++, title: `New todo${this.#todoId}`, completed: false },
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
}
