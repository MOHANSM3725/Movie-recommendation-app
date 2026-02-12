import React from 'react';
import { FiAlertCircle } from 'react-icons/fi';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center max-w-md">
        <FiAlertCircle className="text-6xl text-red-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-white mb-2">Oops! Something went wrong</h3>
        <p className="text-gray-400 mb-6">{message || 'An error occurred. Please try again.'}</p>
        {onRetry && (
          <button onClick={onRetry} className="btn-primary">
            Try Again
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;