import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  doc,
  docData,
  orderBy,
  query,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { PriceHistory, Stock } from './stock.model';

@Injectable({ providedIn: 'root' })
export class StockService {
  private firestore = inject(Firestore);

  getAllStocks(): Observable<Stock[]> {
    const ref = query(
      collection(this.firestore, 'stocks'),
      orderBy('ticker'),
    );
    return collectionData(ref, { idField: 'ticker' }) as Observable<Stock[]>;
  }

  getStockByTicker(ticker: string): Observable<Stock> {
    const ref = doc(this.firestore, `stocks/${ticker}`);
    return docData(ref, { idField: 'ticker' }) as Observable<Stock>;
  }

  getPriceHistory(ticker: string): Observable<PriceHistory[]> {
    const ref = query(
      collection(this.firestore, `stocks/${ticker}/daily`),
      orderBy('date'),
    );
    return collectionData(ref) as Observable<PriceHistory[]>;
  }
}
