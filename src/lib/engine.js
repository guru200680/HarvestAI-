export const CROP_PROFILES = {
  maize: {
    name: "Maize (Kharif)",
    msp: 2090, // ₹ per Quintal (100kg)
    ideal: { N: 100, P: 50, K: 50, pH: 6.5, rainfall: 800, temp: 24, humidity: 60 },
    weights: { N: 0.3, P: 0.15, K: 0.15, pH: 0.1, rainfall: 0.1, temp: 0.1, humidity: 0.1 },
    yield_base: 5000, 
  },
  rice: {
    name: "Rice/Paddy (Kharif)",
    msp: 2183,
    ideal: { N: 120, P: 40, K: 60, pH: 6.0, rainfall: 1500, temp: 28, humidity: 80 },
    weights: { N: 0.25, P: 0.1, K: 0.15, pH: 0.1, rainfall: 0.2, temp: 0.1, humidity: 0.1 },
    yield_base: 4500,
  },
  wheat: {
    name: "Wheat (Rabi)",
    msp: 2275,
    ideal: { N: 100, P: 50, K: 40, pH: 7.0, rainfall: 600, temp: 15, humidity: 50 },
    weights: { N: 0.3, P: 0.15, K: 0.1, pH: 0.15, rainfall: 0.1, temp: 0.1, humidity: 0.1 },
    yield_base: 4000,
  },
  sugarcane: {
    name: "Sugarcane (Annual)",
    msp: 315, // per Quintal (FRP)
    ideal: { N: 200, P: 80, K: 120, pH: 6.5, rainfall: 2000, temp: 30, humidity: 70 },
    weights: { N: 0.2, P: 0.1, K: 0.2, pH: 0.1, rainfall: 0.2, temp: 0.1, humidity: 0.1 },
    yield_base: 70000,
  },
  cotton: {
    name: "Cotton (Kharif)",
    msp: 6620, // long staple
    ideal: { N: 120, P: 60, K: 40, pH: 7.5, rainfall: 1000, temp: 32, humidity: 40 },
    weights: { N: 0.3, P: 0.15, K: 0.1, pH: 0.15, rainfall: 0.1, temp: 0.1, humidity: 0.1 },
    yield_base: 2500,
  },
  cassava: {
    name: "Cassava (Annual)",
    msp: 1650, // Industy avg
    ideal: { N: 50, P: 50, K: 100, pH: 6.0, rainfall: 1200, temp: 28, humidity: 75 },
    weights: { N: 0.2, P: 0.2, K: 0.3, pH: 0.1, rainfall: 0.1, temp: 0.05, humidity: 0.05 },
    yield_base: 25000,
  }
}

export const predictYield = (cropId, measurements) => {
  const profile = CROP_PROFILES[cropId];
  if (!profile) return null;

  let score = 100;
  let recommendations = [];

  // Very basic simulation of AI scoring/penalty logic
  Object.keys(profile.ideal).forEach(key => {
    const diff = Math.abs(measurements[key] - profile.ideal[key]);
    const penalty = (diff / profile.ideal[key]) * 20 * profile.weights[key];
    score -= penalty;

    if (measurements[key] < profile.ideal[key] * 0.8) {
      recommendations.push({
        parameter: key,
        advice: `Deficiency detected: Add more ${key} for better growth.`,
        urgency: "High"
      });
    } else if (measurements[key] > profile.ideal[key] * 1.2) {
       recommendations.push({
        parameter: key,
        advice: `${key} levels are excessive. Consider leaching or alternative soil amendments.`,
        urgency: "Medium"
      });
    }
  });

  const predictedYield = (score / 100) * profile.yield_base;
  const estimatedMarketValue = Math.round((predictedYield / 100) * profile.msp);

  return {
    score: Math.max(0, score.toFixed(1)),
    yield: Math.max(0, predictedYield.toFixed(0)),
    market_value: estimatedMarketValue.toString(),
    recommendations
  };
}

export const suggestBestCrop = (measurements) => {
  const suggestions = Object.entries(CROP_PROFILES).map(([id, profile]) => {
     const prediction = predictYield(id, measurements);
     return { id, name: profile.name, score: parseFloat(prediction.score), potential: prediction.yield };
  });

  return suggestions.sort((a, b) => b.score - a.score)[0];
}
