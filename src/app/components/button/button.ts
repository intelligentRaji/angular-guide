import { ChangeDetectionStrategy, Component, input } from '@angular/core';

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
  },
})
export class Button {
  readonly appearance = input.required<Appearance>();
  readonly size = input.required<Size>();
}
