import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CardListState } from '../../services/card-list-state';
import { Card } from '../card/card';

@Component({
  selector: 'app-card-list',
  imports: [Card],
  templateUrl: './card-list.html',
  styleUrl: './card-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardList {
  readonly #state = inject(CardListState);

  readonly cards = this.#state.cards;
}
