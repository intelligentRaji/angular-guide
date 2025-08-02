import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NO_CONTENT_MESSAGE } from './no-content-message';

@Component({
  template: `{{ message }}`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class NoContentComponent {
  readonly message = inject(NO_CONTENT_MESSAGE);
}
