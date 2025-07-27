import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Card } from './ui/card/card';
import { CardListState } from './card-list-state';

@Component({
  selector: 'app-card-list',
  imports: [Card],
  templateUrl: './card-list.html',
  styleUrl: './card-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [CardListState],
})
export class CardList {
  readonly #state = inject(CardListState);

  readonly cards = this.#state.cards;
}
