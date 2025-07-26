import { Directive, effect, inject, input, TemplateRef, ViewContainerRef } from '@angular/core';
import { NoContent } from '../components/no-content/no-content';

@Directive({
  selector: 'ng-template[appNoContent]',
})
export class NoContentDirective<T> {
  readonly #templateRef = inject(TemplateRef);
  readonly #vcr = inject(ViewContainerRef);

  content = input.required<T>({ alias: 'appNoContent' });

  constructor() {
    effect(() => {
      if (this.content()) {
        this.#vcr.clear();
        this.#vcr.createEmbeddedView(this.#templateRef);
      } else {
        this.#vcr.clear();
        this.#vcr.createComponent(NoContent);
      }
    });
  }
}
