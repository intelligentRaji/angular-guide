import { Injectable } from '@angular/core';
import { Theme } from '../../utils/theme/theme';
import { StorageService } from './storage';

export type LocalStorageState = {
  theme: Theme;
};

@Injectable({
  providedIn: 'root',
  useFactory: () => new LocalStorageService(localStorage, 'guide'),
})
export class LocalStorageService extends StorageService<LocalStorageState> {}
