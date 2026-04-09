import { Timestamp } from '@angular/fire/firestore';

export interface Stock {
  ticker: string;
  name: string;
  sector: string;
  description: string;
  currentPrice: number;
  previousClose: number;
  volatility: number;
  drift: number;
  lastUpdated: Timestamp;
}

export interface PriceHistory {
  open: number;
  close: number;
  high: number;
  low: number;
  date: Timestamp;
}
