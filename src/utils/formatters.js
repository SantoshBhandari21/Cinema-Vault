/**
 * Format utilities for data transformation
 */

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

export const formatPercentage = (value) => {
  return `${Math.round(value)}%`;
};

export const formatVoteCount = (count) => {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M`;
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`;
  }
  return count.toString();
};

export const getAgeRating = (releaseDate) => {
  if (!releaseDate) return "N/A";
  const year = new Date(releaseDate).getFullYear();
  const currentYear = new Date().getFullYear();
  const age = currentYear - year;

  if (age < 5) return "Recently Released";
  if (age < 10) return "Recent";
  if (age < 20) return "10+ Years Old";
  return "Classics";
};
