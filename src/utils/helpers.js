/**
 * Format a date string to readable format
 */
export const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

/**
 * Format runtime in hours and minutes
 */
export const formatRuntime = (minutes) => {
  if (!minutes) return "N/A";
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
};

/**
 * Format large numbers with commas
 */
export const formatNumber = (num) => {
  if (!num) return "0";
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

/**
 * Truncate text to specific length
 */
export const truncateText = (text, length = 100) => {
  if (!text) return "";
  return text.length > length ? `${text.substring(0, length)}...` : text;
};

/**
 * Get rating color based on score
 */
export const getRatingColor = (rating) => {
  if (rating >= 8) return "#10b981"; // Green
  if (rating >= 6) return "#f59e0b"; // Amber
  if (rating >= 4) return "#ef4444"; // Red
  return "#6b7280"; // Gray
};

/**
 * Generate a random ID
 */
export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Check if user is on mobile
 */
export const isMobileDevice = () => {
  return window.innerWidth <= 768;
};

/**
 * Debounce function
 */
export const debounce = (func, delay) => {
  let timeoutId;
  return function debounced(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Get youtube video ID from URL or key
 */
export const getYoutubeEmbedUrl = (key) => {
  if (!key) return "";
  return `https://www.youtube.com/embed/${key}`;
};
