import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { StockService } from '../../../core/stock/stock-service';
import { calcPercentChange, formatPercentChange } from '../../../shared/percentChange';

@Component({
  selector: 'app-stock-detail',
  imports: [RouterLink],
  templateUrl: './stock-detail.html',
  styleUrl: './stock-detail.css',
})
export class StockDetail {
  private route = inject(ActivatedRoute);
  private stockService = inject(StockService);

  stock = toSignal(
    this.route.paramMap.pipe(
      switchMap(params => this.stockService.getStockByTicker(params.get('ticker')!)),
    ),
  );

  percentChange = computed(() => {
    const s = this.stock();
    if (!s) return 0;
    return calcPercentChange(s.currentPrice, s.previousClose);
  });

  formattedChange = computed(() => formatPercentChange(this.percentChange()));
  isPositive = computed(() => this.percentChange() >= 0);
}
