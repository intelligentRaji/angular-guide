import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'a[link]',
  imports: [],
  template: `<ng-content />`,
  styleUrl: './link.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Link {}
