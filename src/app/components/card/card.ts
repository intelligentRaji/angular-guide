import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CardType } from '../../types/card';
import { NO_CONTENT_MESSAGE } from '../../constants/no-content-message';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Card {
  readonly card = input.required<CardType>();

  readonly noContentMessage = NO_CONTENT_MESSAGE;
}
