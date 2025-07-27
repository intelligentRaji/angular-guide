import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'todo-list',
  },
  {
    path: 'todo-list',
    loadComponent: () => import('@todo-list/todo-list').then((m) => m.TodoList),
  },
  {
    path: 'card-list',
    loadComponent: () => import('@card-list/card-list').then((m) => m.CardList),
  },
];
