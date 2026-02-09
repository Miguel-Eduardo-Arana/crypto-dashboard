// cripto-data.service.ts
import { Injectable } from '@angular/core';
import { interval, map, share, Observable } from 'rxjs';
import { CryptoFeed } from '../models/crypto.model'; // Asegúrate de que la ruta sea correcta

/**
 * Servicio encargado de la simulación de precios de criptoactivos en tiempo real.
 * Utiliza un algoritmo de 'Random Walk' para simular movimientos de mercado realistas.
 */
@Injectable({
  providedIn: 'root'
})
export class CryptoDataService {
  
  /** * Precios actuales (Estado de la aplicación). 
   * Se inicializa con valores base aproximados.
   */
  private currentPrices: CryptoFeed = {
    'BTC': 70800, 
    'ETH': 2123, 
    'SOL': 88, 
    'DOT': 1.3, 
    'ADA': 0.5
  };

  constructor() { }

  /**
   * Calcula la variación de precios usando Random Walk.
   * Multiplica el precio anterior por un factor de cambio basado en volatilidad.
   * @returns Un nuevo objeto con los precios actualizados.
   */
  private generateMockPrices(): CryptoFeed {
    const assets = Object.keys(this.currentPrices);
    
    assets.forEach(asset => {
      // 0.002 representa un 0.2% de volatilidad por cada iteración
      const volatility = 0.002; 
      
      // Genera un número entre -volatility y +volatility
      const changePercent = (Math.random() * 2 * volatility) - volatility;
      
      // Aplicamos el cambio: PrecioNuevo = PrecioAnterior * (1 + delta)
      this.currentPrices[asset] *= (1 + changePercent);
    });

    // Retornamos una copia (spread operator) para asegurar la inmutabilidad
    return { ...this.currentPrices };
  }

  /**
   * Expone el flujo de datos (Stream) de precios.
   * Emite una actualización cada 200ms -> 1000 ms.
   * @returns Observable que emite el estado actual de los 5 activos.
   */
  simulatePriceFeed(): Observable<CryptoFeed> {
    return interval(1000).pipe(
      map(() => this.generateMockPrices()),
      // share() permite que múltiples componentes escuchen el mismo stream 
      // sin ejecutar procesos de cálculo duplicados.
      share()
    );
  }
}