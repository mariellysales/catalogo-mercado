import { CurrencyPipe } from '@angular/common';
import { Component, inject, computed } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProdutoService } from '../produto-service';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  PoBreadcrumb,
  PoInfoModule,
  PoPageAction,
  PoPageModule,
  PoTagModule,
  PoTagType,
  PoWidgetModule,
} from '@po-ui/ng-components';

@Component({
  imports: [CurrencyPipe, PoPageModule, PoWidgetModule, PoInfoModule, PoTagModule],
  selector: 'app-produto-detalhe',
  styleUrl: './produto-detalhe.css',
  templateUrl: './produto-detalhe.html',
})
export class ProdutoDetalhe {
  private route = inject(ActivatedRoute);
  private produtoService = inject(ProdutoService);

  private id = Number(this.route.snapshot.paramMap.get('id'));
  produto = toSignal(this.produtoService.buscaPorId(this.id));

  readonly tipoAlerta = PoTagType.Danger;
  readonly acoes: Array<PoPageAction> = [{ label: 'Voltar', url: '/produtos' }];

  breadcrumb = computed<PoBreadcrumb>(() => ({
    items: [{ label: 'Produtos', link: '/produtos' }, { label: this.produto()?.nome ?? 'Produto' }],
  }));
}
