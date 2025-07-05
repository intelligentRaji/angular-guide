import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Button {
  @Input() text = '';

  @Input() appearance: 'positive' | 'negative' = 'positive';
  @Input() size: 's' | 'm' | 'l' = 'l';

  @Output() readonly buttonClick = new EventEmitter<void>();
}
