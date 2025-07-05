import { Injectable, resource } from '@angular/core';
import { TODOOOOOOOOS } from '../constants/todos';
import { Todo } from '../types/todo';

@Injectable({
  providedIn: 'root',
})
export class TodoListState {
  readonly todos = resource({
    loader: () => new Promise((resolve) => setTimeout(resolve, 3000)).then(() => TODOOOOOOOOS),
    defaultValue: [],
  });
  #todoId = Math.max(...TODOOOOOOOOS.map((todo) => todo.id)) + 1;

  addTodo() {
    const id = this.#todoId++;
    this.todos.update((todos) => [...todos, { id, title: `New todo${id}`, completed: false }]);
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
