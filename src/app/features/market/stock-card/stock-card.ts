import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Stock } from '../../../core/stock/stock.model';
import { calcPercentChange, formatPercentChange } from '../../../shared/percentChange';

@Component({
  selector: 'app-stock-card',
  imports: [RouterLink],
  templateUrl: './stock-card.html',
  styleUrl: './stock-card.css',
})
export class StockCard {
  stock = input.required<Stock>();

  percentChange = computed(() => calcPercentChange(this.stock().currentPrice, this.stock().previousClose));
  formattedChange = computed(() => formatPercentChange(this.percentChange()));
  isPositive = computed(() => this.percentChange() >= 0);
}
