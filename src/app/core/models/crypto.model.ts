export interface CryptoPrice {
  symbol: string;
  price: number;
  change24h?: number; // El '?' significa que es opcional
}

// Para tu feed actual que es un objeto con claves
export interface CryptoFeed {
  [key: string]: number;
}