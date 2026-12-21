import { Component, computed, signal, inject } from '@angular/core';
import { Produto, ProdutoService } from '../produto-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import {
  PoPageAction,
  PoPageModule,
  PoTableAction,
  PoTableColumn,
  PoTableModule,
  PoTagType,
} from '@po-ui/ng-components';

@Component({
  imports: [PoPageModule, PoTableModule],
  selector: 'app-produto-lista',
  styleUrl: './produto-lista.css',
  templateUrl: './produto-lista.html',
})
export class ProdutoLista {
  private produtoService = inject(ProdutoService);
  private router = inject(Router);
  produtos = toSignal(this.produtoService.listar(), { initialValue: [] });

  apenasEstoqueBaixo = signal(false);

  produtosVisiveis = computed(() =>
    this.apenasEstoqueBaixo() ? this.produtos().filter((p) => p.estoque <= 5) : this.produtos(),
  );

  itensTabela = computed(() =>
    this.produtosVisiveis().map((p) => ({ ...p, situacao: p.estoque <= 5 ? 'baixo' : 'ok' })),
  );

  readonly colunas: Array<PoTableColumn> = [
    { property: 'nome', label: 'Produto' },
    { property: 'preco', label: 'Preço', type: 'currency', format: 'BRL' },
    { property: 'estoque', label: 'Estoque', type: 'number' },
    {
      property: 'situacao',
      label: 'Situação',
      type: 'label',
      labels: [
        { value: 'baixo', label: 'Estoque baixo', type: PoTagType.Danger },
        { value: 'ok', label: 'Em estoque', type: PoTagType.Success },
      ],
    },
  ];

  readonly acoesTabela: Array<PoTableAction> = [
    {
      label: 'Ver detalhe',
      action: (produto: Produto) => this.router.navigate(['/produtos', produto.id]),
    },
  ];

  acoesPagina = computed<Array<PoPageAction>>(() => [
    {
      label: this.apenasEstoqueBaixo() ? 'Mostrar todos' : 'Só estoque baixo',
      action: () => this.alternarFiltro(),
    },
  ]);

  alternarFiltro() {
    this.apenasEstoqueBaixo.update((valor) => !valor);
  }
}
