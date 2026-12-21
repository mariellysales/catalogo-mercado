import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProdutoService } from '../produto-service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-produto-detalhe',
  styleUrl: './produto-detalhe.css',
  templateUrl: './produto-detalhe.html',
})
export class ProdutoDetalhe {
  private route = inject(ActivatedRoute);
  private produtoService = inject(ProdutoService);

  private id = Number(this.route.snapshot.paramMap.get('id'));
  produto = toSignal(this.produtoService.buscaPorId(this.id));
}
