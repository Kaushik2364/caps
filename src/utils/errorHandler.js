/**
 * Utility functions for handling errors consistently across the application
 */

export const getErrorMessage = (error) => {
  if (error.isNetworkError) {
    return 'Network error. Please check your connection and try again.';
  }
  
  if (error.message) {
    return error.message;
  }
  
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  
  if (error.response?.data?.error) {
    return error.response.data.error;
  }
  
  return 'An unexpected error occurred. Please try again.';
};

export const showError = (error, customMessage = null) => {
  const message = customMessage || getErrorMessage(error);
  alert(message);
  console.error('Error details:', error);
};

export const handleApiError = (error, context = 'operation') => {
  const message = getErrorMessage(error);
  console.error(`Error in ${context}:`, error);
  return message;
};

