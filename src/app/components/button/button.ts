import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'button[appButton]',
  template: `<ng-content />`,
  styleUrl: './button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.data-appearance]': 'appearance',
    '[attr.data-size]': 'size',
  },
})
export class Button {
  @Input() appearance: 'positive' | 'negative' = 'positive';
  @Input() size: 's' | 'm' | 'l' = 'l';
}
