import toast from "react-hot-toast";

/**
 * Reusable Toast Abstraction aligning to WavyNova aesthetics
 * Powered by react-hot-toast (mounted globally in App.jsx)
 */

export const Toast = {
  success: (message) => {
    toast.success(message, {
      iconTheme: {
        primary: '#10b981',
        secondary: '#131316',
      },
      style: {
        border: '1px solid #10b98133',
      }
    });
  },
  
  error: (message) => {
    toast.error(message, {
      iconTheme: {
        primary: '#ef4444',
        secondary: '#131316',
      },
      style: {
        border: '1px solid #ef444433',
      }
    });
  },

  info: (message) => {
    toast(message, {
      icon: 'ℹ️',
      style: {
        border: '1px solid var(--color-border)',
      }
    });
  },

  loading: (message) => {
    return toast.loading(message);
  },
  
  dismiss: (toastId) => {
    toast.dismiss(toastId);
  }
};
