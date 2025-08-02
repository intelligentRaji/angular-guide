import { Directive, effect, inject, input, TemplateRef, ViewContainerRef } from '@angular/core';
import { NoContentComponent } from './no-content';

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
  standalone: false,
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
        this.#vcr.createComponent(NoContentComponent);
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
