import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable, map } from 'rxjs';

export interface Produto {
  id: number;
  nome: string;
  preco: number;
  estoque: number;
}

@Service()
export class ProdutoService {
  private http = inject(HttpClient);

  listar(): Observable<Produto[]> {
    return this.http.get<Produto[]>('/produtos.json');
  }

  buscaPorId(id: number): Observable<Produto | undefined> {
    return this.listar().pipe(map((lista) => lista.find((p) => p.id === id)));
  }
}
