import { ChangeDetectionStrategy, Component, contentChild, input } from '@angular/core';

export type Appearance = 'positive' | 'negative';
export type Size = 's' | 'm' | 'l';

@Component({
  selector: 'button[appButton]',
  template: `<ng-content /> <ng-content select="app-icon" />`,
  styleUrl: './button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.data-appearance]': 'appearance()',
    '[attr.data-size]': 'size()',
    '[class.icon]': 'icon() !== null',
  },
})
export class Button {
  readonly appearance = input.required<Appearance>();
  readonly size = input.required<Size>();

  readonly icon = contentChild('app-icon');
}
