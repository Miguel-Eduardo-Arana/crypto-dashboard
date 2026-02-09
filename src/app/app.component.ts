import { Component, OnInit, signal, computed, ChangeDetectionStrategy, OnDestroy } from '@angular/core';
import { CryptoDataService } from './core/services/crypto-data.service';
import { CryptoFeed } from './core/models/crypto.model';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush 
})
export class AppComponent implements OnInit, OnDestroy {
  pricesSignal = signal<CryptoFeed>({});
  currentTime = signal<Date>(new Date());
  workerStats = signal<{ [key: string]: any }>({});
  priceThreshold = signal<number>(1000); 
  
  private previousPrices: CryptoFeed = {};
  private worker: Worker | null = null;

  topPerformer = computed(() => {
    const prices = this.pricesSignal();
    const keys = Object.keys(prices);
    if (keys.length === 0) return '---';
    return keys.reduce((a, b) => prices[a] > prices[b] ? a : b);
  });

  changes = computed(() => {
    const current = this.pricesSignal();
    const result: { [key: string]: number } = {};
    Object.keys(current).forEach(key => {
      const old = this.previousPrices[key];
      result[key] = old ? ((current[key] - old) / old) * 100 : 0;
    });
    return result;
  });

  highValueAssets = computed(() => {
    const prices = this.pricesSignal();
    const threshold = this.priceThreshold();
    const alerts: { [key: string]: boolean } = {};
    Object.keys(prices).forEach(key => {
      alerts[key] = prices[key] > threshold;
    });
    return alerts;
  });

  constructor(private cryptoService: CryptoDataService) {}

  updateThreshold(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.priceThreshold.set(Number(value));
  }

  ngOnInit() {
    if (typeof Worker !== 'undefined') {
      this.worker = new Worker(new URL('./crypto-stats.worker', import.meta.url));
      this.worker.onmessage = ({ data }) => {
        this.workerStats.set(data);
      };
    }

    this.cryptoService.simulatePriceFeed().subscribe(newData => {
      this.previousPrices = { ...this.pricesSignal() };
      this.pricesSignal.set(newData);
      this.currentTime.set(new Date());
      if (this.worker) this.worker.postMessage(newData);
    });
  }

  ngOnDestroy() {
    if (this.worker) this.worker.terminate();
  }
}