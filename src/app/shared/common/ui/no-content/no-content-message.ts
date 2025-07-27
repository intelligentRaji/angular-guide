import { InjectionToken } from '@angular/core';

const DEFAULT_NO_CONTENT_MESSAGE = ' No content ';

export const NO_CONTENT_MESSAGE = new InjectionToken('NO_CONTENT_MESSAGE', {
  providedIn: 'root',
  factory: () => DEFAULT_NO_CONTENT_MESSAGE,
});
