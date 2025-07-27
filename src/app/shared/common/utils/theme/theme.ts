import { InjectionToken, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

const DEFAULT_THEME = 'light';

export const THEME = new InjectionToken('THEME', {
  providedIn: 'root',
  factory: () => {
    const theme = signal<Theme>(DEFAULT_THEME);

    return Object.assign(theme, {
      toggle: () => {
        theme.update((current) => (current === 'dark' ? 'light' : 'dark'));
      },
    });
  },
});
