import { inject, Injectable } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { CardsApi } from '@data-access/cards-api/cards-api';

@Injectable({
  providedIn: 'root',
})
export class CardListState {
  readonly #cardsApi = inject(CardsApi);

  cards = rxResource({
    stream: () => this.#cardsApi.getCards(),
    defaultValue: [],
  });
}
