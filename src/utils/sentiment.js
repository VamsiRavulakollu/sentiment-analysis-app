const positiveWords = [
  "good", "great", "excellent", "amazing", "awesome",
  "fast", "happy", "satisfied", "love"
];

const negativeWords = [
  "bad", "worst", "poor", "slow", "late",
  "damaged", "angry", "hate", "disappointed"
];

export function analyzeSentiment(text) {
  const lowerText = text.toLowerCase();
  let score = 0;
  let matches = 0;

  positiveWords.forEach((word) => {
    if (lowerText.includes(word)) {
      score++;
      matches++;
    }
  });

  negativeWords.forEach((word) => {
    if (lowerText.includes(word)) {
      score--;
      matches++;
    }
  });

  // Decide sentiment
  let label = "Neutral";
  if (score > 0) label = "Positive";
  if (score < 0) label = "Negative";

  // Confidence calculation (simple & explainable)
  let confidence = 60; // base confidence
  if (matches > 0) {
    confidence = Math.min(95, 60 + matches * 10);
  }

  return {
    label,
    confidence
  };
}
