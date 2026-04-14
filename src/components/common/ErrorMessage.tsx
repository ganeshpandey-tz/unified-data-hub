import React from 'react';
import './ErrorMessage.css';

interface ErrorMessageProps {
  message: string;
  retry?: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, retry }) => {
  return (
    <div className="error-message">
      <div className="error-icon">⚠️</div>
      <p className="error-text">{message}</p>
      {retry && (
        <button className="retry-button" onClick={retry}>
          Retry
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
