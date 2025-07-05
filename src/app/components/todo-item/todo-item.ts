import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  HostBinding,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { Todo } from '../../types/todo';
import { Button } from '../button/button';

@Component({
  selector: 'app-todo-item',
  imports: [Button],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoItem implements OnInit {
  @Input({ required: true })
  todo!: Todo;

  @HostBinding('class.completed')
  completed = false;

  @Output()
  readonly complete = new EventEmitter<void>();

  @Output()
  readonly remove = new EventEmitter<void>();

  constructor() {
    console.log('TodoItem rerendered');
  }

  ngOnInit() {
    this.completed = this.todo.completed;
  }
}
