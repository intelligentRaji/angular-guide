import { effect, inject, InjectionToken, signal } from '@angular/core';
import { LocalStorageService } from '@data-access/storage/local-storage';

export type Theme = 'dark' | 'light';

const THEME_KEY = 'theme';
const DEFAULT_THEME = 'light';

export const THEME = new InjectionToken('THEME', {
  providedIn: 'root',
  factory: () => {
    const storage = inject(LocalStorageService);

    const theme = storage.getItem(THEME_KEY, DEFAULT_THEME);

    const themeSignal = signal<Theme>(theme);

    effect(() => {
      storage.setItem(THEME_KEY, themeSignal());
    });

    return Object.assign(themeSignal, {
      toggle: () => {
        themeSignal.update((current) => (current === 'dark' ? 'light' : 'dark'));
      },
    });
  },
});
