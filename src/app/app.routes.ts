import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'todo-list',
  },
  {
    path: 'todo-list',
    loadComponent: () => import('./components/todo-list/todo-list').then((m) => m.TodoList),
  },
  {
    path: 'card-list',
    loadComponent: () => import('./components/card-list/card-list').then((m) => m.CardList),
  },
];
