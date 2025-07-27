import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavLink } from '@ui/link/link';

@Component({
  selector: 'app-header',
  imports: [NavLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {}
