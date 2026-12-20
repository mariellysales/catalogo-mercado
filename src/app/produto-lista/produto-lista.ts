import { Component, computed, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

interface Produto {
  id: number;
  nome: string;
  preco: number;
  estoque: number;
}

@Component({
  imports: [CurrencyPipe],
  selector: 'app-produto-lista',
  styleUrl: './produto-lista.css',
  templateUrl: './produto-lista.html',
})
export class ProdutoLista {
  produtos: Produto[] = [
    { id: 1, nome: 'Arroz 5kg', preco: 27.9, estoque: 40 },
    { id: 2, nome: 'Feijão carioca 1kg', preco: 8.49, estoque: 3 },
    { id: 3, nome: 'Leite integral 1L', preco: 5.29, estoque: 120 },
    { id: 4, nome: 'Café 500g', preco: 18.9, estoque: 5 },
    { id: 5, nome: 'Óleo de soja 900ml', preco: 7.99, estoque: 60 },
  ];

  apenasEstoqueBaixo = signal(false);

  produtosVisiveis = computed(() =>
    this.apenasEstoqueBaixo() ? this.produtos.filter((p) => p.estoque <= 5) : this.produtos,
  );

  alternarFiltro() {
    this.apenasEstoqueBaixo.update((valor) => !valor);
  }
}
