import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { CardType } from '@data-access/cards-api/card';
import { NoContent } from '@ui/no-content/no-content-module';

@Component({
  selector: 'app-card',
  imports: [NoContent, DatePipe],
  templateUrl: './card.html',
  styleUrl: './card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Card {
  readonly card = input.required<CardType>();
}
