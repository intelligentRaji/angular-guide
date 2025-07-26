import { Directive, effect, inject, input, TemplateRef, ViewContainerRef } from '@angular/core';
import { NoContent } from '../components/no-content/no-content';

class NoContentContext<T> {
  $implicit: T;
  appNoContent: T;

  constructor(content: T) {
    this.$implicit = content;
    this.appNoContent = content;
  }
}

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
        this.#vcr.createEmbeddedView(this.#templateRef, new NoContentContext(this.content()));
      } else {
        this.#vcr.clear();
        this.#vcr.createComponent(NoContent);
      }
    });
  }

  static ngTemplateContextGuard<T>(
    dir: NoContentDirective<T>,
    ctx: unknown,
  ): ctx is NoContentContext<NonNullable<T>> {
    return true;
  }
}
