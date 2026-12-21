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
  private api = 'http://localhost:5065';

  listar(): Observable<Produto[]> {
    return this.http.get<Produto[]>(`${this.api}/produtos`);
  }

  buscaPorId(id: number): Observable<Produto | undefined> {
    return this.http.get<Produto>(`${this.api}/produtos/${id}`);
  }
}
