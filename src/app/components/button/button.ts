import { ChangeDetectionStrategy, Component, contentChild, input } from '@angular/core';
import { Icon } from '../icon/icon';

export type Appearance = 'positive' | 'negative';
export type Size = 's' | 'm' | 'l';

@Component({
  selector: 'button[appButton]',
  template: `<ng-content />`,
  styleUrl: './button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.data-appearance]': 'appearance()',
    '[attr.data-size]': 'size()',
    '[class.icon]': 'icon()',
  },
})
export class Button {
  readonly appearance = input.required<Appearance>();
  readonly size = input.required<Size>();

  readonly icon = contentChild(Icon);
}
