import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Button } from '@ui/button/button';
import { Icon } from '@ui/icon/icon';
import { NavLink } from '@ui/link/link';
import { THEME } from '@utils/theme/theme';

@Component({
  selector: 'app-header',
  imports: [NavLink, Button, Icon],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  readonly theme = inject(THEME);

  readonly icon = computed(() => (this.theme() === 'dark' ? 'sun' : 'moon'));
}
