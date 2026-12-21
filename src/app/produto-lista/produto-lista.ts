import { Component, computed, signal, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ProdutoService } from '../produto-service';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-produto-lista',
  styleUrl: './produto-lista.css',
  templateUrl: './produto-lista.html',
})
export class ProdutoLista {
  private produtoService = inject(ProdutoService);
  produtos = this.produtoService.listar();

  apenasEstoqueBaixo = signal(false);

  produtosVisiveis = computed(() =>
    this.apenasEstoqueBaixo() ? this.produtos.filter((p) => p.estoque <= 5) : this.produtos,
  );

  alternarFiltro() {
    this.apenasEstoqueBaixo.update((valor) => !valor);
  }
}
