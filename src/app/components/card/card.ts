import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CardType } from '../../types/card';
import { NoContentPipe } from '../../pipes/no-content-pipe';
import { NoContentDirective } from '../../directives/no-content-directive';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-card',
  imports: [NoContentPipe, NoContentDirective, DatePipe],
  templateUrl: './card.html',
  styleUrl: './card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Card {
  readonly card = input.required<CardType>();
}
