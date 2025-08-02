import { NgModule } from '@angular/core';
import { NoContentDirective } from './no-content-directive';
import { NoContentPipe } from './no-content-pipe';
import { NoContentComponent } from './no-content';

@NgModule({
  declarations: [NoContentDirective, NoContentPipe, NoContentComponent],
  exports: [NoContentDirective, NoContentPipe],
})
export class NoContent {}
