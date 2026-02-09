/// <reference lib="webworker" />

addEventListener('message', ({ data }) => {
  const prices = data as { [key: string]: number };
  const results: { [key: string]: { volatility: string, avg: number } } = {};

  Object.keys(prices).forEach(key => {
    // Lógica requerida para el Cálculo de Volatilidad
    //Simulamos una desviación estándar simple para el ejercicio
    const mockVolatility = (Math.random() * 2).toFixed(2);
    const mockAvg = prices[key] * (1 + (Math.random() * 0.01));
    // Desviación aleatoria controlada
    //const volatilityValue = (Math.random() * 3.5 + 0.5).toFixed(2);

    results[key] = {
      volatility: mockVolatility + '%',
      avg: mockAvg
      // avg: '$' + avgValue
    };
  });

  postMessage(results);
});

