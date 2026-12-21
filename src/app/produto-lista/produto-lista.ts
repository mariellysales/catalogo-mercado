import { Component, computed, signal, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ProdutoService } from '../produto-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { PoPageModule } from '@po-ui/ng-components';

@Component({
  imports: [CurrencyPipe, RouterLink, PoPageModule],
  selector: 'app-produto-lista',
  styleUrl: './produto-lista.css',
  templateUrl: './produto-lista.html',
})
export class ProdutoLista {
  private produtoService = inject(ProdutoService);
  produtos = toSignal(this.produtoService.listar(), { initialValue: [] });

  apenasEstoqueBaixo = signal(false);

  produtosVisiveis = computed(() =>
    this.apenasEstoqueBaixo() ? this.produtos().filter((p) => p.estoque <= 5) : this.produtos(),
  );

  alternarFiltro() {
    this.apenasEstoqueBaixo.update((valor) => !valor);
  }
}
