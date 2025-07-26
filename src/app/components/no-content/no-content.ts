import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NO_CONTENT_MESSAGE } from '../../constants/no-content-message';

@Component({
  template: `{{ message }}`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoContent {
  readonly message = NO_CONTENT_MESSAGE;
}
