import { Routes } from '@angular/router';
import { ProdutoLista } from './produto-lista/produto-lista';

export const routes: Routes = [
  { path: '', redirectTo: 'produtos', pathMatch: 'full' },
  { path: 'produtos', component: ProdutoLista },
  {
    path: 'produtos/:id',
    loadComponent: () => import('./produto-detalhe/produto-detalhe').then((m) => m.ProdutoDetalhe),
  },
];
