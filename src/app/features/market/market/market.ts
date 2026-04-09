import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/auth/auth-service';
import { StockService } from '../../../core/stock/stock-service';
import { StockCard } from '../stock-card/stock-card';

@Component({
  selector: 'app-market',
  imports: [StockCard],
  templateUrl: './market.html',
  styleUrl: './market.css',
})
export class Market {
  private stockService = inject(StockService);
  private authService = inject(AuthService);
  private router = inject(Router);

  async logOut(): Promise<void> {
    await this.authService.logOut();
    this.router.navigate(['/']);
  }

  private stocks = toSignal(this.stockService.getAllStocks(), { initialValue: [] });
  filter = signal('');

  filteredStocks = computed(() => {
    const query = this.filter().toLowerCase().trim();
    if (!query) return this.stocks();
    return this.stocks().filter(s =>
      s.ticker.toLowerCase().includes(query) ||
      s.name.toLowerCase().includes(query) ||
      s.sector.toLowerCase().includes(query),
    );
  });
}
