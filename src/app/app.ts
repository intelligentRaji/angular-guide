import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Layout } from './components/layout/layout';

@Component({
  selector: 'app-root',
  imports: [Layout],
  template: `<app-layout />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
