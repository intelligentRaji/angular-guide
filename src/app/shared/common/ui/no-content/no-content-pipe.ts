import { inject, Pipe, PipeTransform } from '@angular/core';
import { NO_CONTENT_MESSAGE } from './no-content-message';

@Pipe({
  name: 'noContent',
  standalone: false,
})
export class NoContentPipe implements PipeTransform {
  readonly #noContentMessage = inject(NO_CONTENT_MESSAGE);

  transform<T>(value: T): T | string {
    return value ?? this.#noContentMessage;
  }
}
