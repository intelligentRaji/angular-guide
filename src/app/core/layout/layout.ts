import { ChangeDetectionStrategy, Component, DOCUMENT, effect, inject } from '@angular/core';
import { Header } from '../header/header';
import { RouterOutlet } from '@angular/router';
import { THEME } from '@utils/theme/theme';

@Component({
  selector: 'app-layout',
  imports: [Header, RouterOutlet],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Layout {
  readonly body = inject(DOCUMENT).body;
  readonly theme = inject(THEME);

  constructor() {
    effect(() => {
      this.body.setAttribute('data-theme', this.theme());
    });
  }
}
