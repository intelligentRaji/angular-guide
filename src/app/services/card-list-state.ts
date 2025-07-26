import { inject, Injectable } from '@angular/core';
import { CardsApi } from './cards-api';
import { rxResource } from '@angular/core/rxjs-interop';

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
