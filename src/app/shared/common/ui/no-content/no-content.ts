import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NO_CONTENT_MESSAGE } from './no-content-message';

@Component({
  template: `{{ message }}`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoContent {
  readonly message = inject(NO_CONTENT_MESSAGE);
}
