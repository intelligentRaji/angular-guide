import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Button } from '@ui/button/button';
import { Icon } from '@ui/icon/icon';
import { Todo } from '../../types/todo';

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
