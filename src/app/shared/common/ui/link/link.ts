import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'a[link]',
  template: `<ng-content />`,
  styleUrl: './link.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Link {}

@Component({
  selector: 'a[navLink]',
  template: `<ng-content />`,
  styleUrl: './link.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    {
      directive: RouterLink,
      inputs: ['routerLink: navLink'],
    },
    RouterLinkActive,
  ],
})
export class NavLink {
  #routerLinkActive = inject(RouterLinkActive);

  constructor() {
    this.#routerLinkActive.routerLinkActive = 'active';
    this.#routerLinkActive.ariaCurrentWhenActive = 'page';
  }
}
