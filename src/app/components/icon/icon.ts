import { ChangeDetectionStrategy, Component, inject, input, resource } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-icon',
  imports: [],
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[innerHTML]': 'content.value()',
  },
})
export class Icon {
  readonly #domSanitizer = inject(DomSanitizer);

  readonly icon = input.required<string>();

  readonly content = resource({
    params: () => this.icon(),
    loader: async ({ params }) => {
      const res = await fetch(`/icons/${params}.svg`);
      const content = await res.text();
      return this.#domSanitizer.bypassSecurityTrustHtml(content);
    },
    defaultValue: this.#domSanitizer.bypassSecurityTrustHtml(''),
  });
}
