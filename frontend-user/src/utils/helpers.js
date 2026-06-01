// Utility helper functions

export const formatDate = (date) => {
  // TODO: Implement date formatting
  return new Date(date).toLocaleDateString();
};

export const formatNumber = (num) => {
  // TODO: Implement number formatting
  return num.toLocaleString();
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};