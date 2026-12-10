export function calculateEconomics(downstream, modularity, delay, reusePercent) {
  const avoided = downstream * reusePercent / 100;
  return { avoided, net: avoided - modularity - delay, threshold: 100 * (modularity + delay) / downstream };
}

export const formatValue = (value) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(value);
export function thresholdLabel(threshold) {
  return threshold > 100
    ? `${formatValue(threshold)}% — infeasible (above 100%)`
    : `${formatValue(threshold)}%`;
}
