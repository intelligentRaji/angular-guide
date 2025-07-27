import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { NoContentPipe } from '@ui/no-content/no-content-pipe';
import { NoContentDirective } from '@ui/no-content/no-content-directive';
import { CardType } from '@data-access/cards-api/card';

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
