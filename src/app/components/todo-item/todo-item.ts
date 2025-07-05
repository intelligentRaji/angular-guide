import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Todo } from '../../types/todo';
import { Button } from '../button/button';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-todo-item',
  imports: [Button, Icon],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.completed]': 'todo().completed',
  },
})
export class TodoItem {
  readonly todo = input.required<Todo>();

  readonly complete = output<void>();
  readonly remove = output<void>();
}
