import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CardType } from '../types/card';

@Injectable({
  providedIn: 'root',
})
export class CardsApi {
  #http = inject(HttpClient);

  getCards() {
    return this.#http.get<CardType[]>('/cards.json');
  }
}
