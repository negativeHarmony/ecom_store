import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './ErrorPage.module.css';

const ErrorPage = ({ onRetry }) => {
  const navigate = useNavigate();

  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  const handleGoHome = () => {
    navigate('/');
  };

  const handleContactSupport = () => {
    navigate('home');
  };

  return (
    <div className={styles.errorContainer}>
      <div className={styles.errorContent}>
        <div className={styles.errorIcon}>
          📡
        </div>
        
        <h1 className={styles.errorTitle}>Connection Error</h1>
        
        <p className={styles.errorMessage}>
          We couldn't connect to our servers. This might be due to:
        </p>

        <ul className={styles.errorList}>
          <li>• Internet connection issues</li>
          <li>• Temporary server maintenance</li>
          <li>• Network restrictions</li>
        </ul>

        <div className={styles.errorActions}>
          <button 
            className={styles.retryButton} 
            onClick={handleRetry}
          >
            🔄 Try Again
          </button>
          
          <button 
            className={styles.homeButton} 
            onClick={handleGoHome}
          >
            🏠 Go Home
          </button>
        </div>

        <div className={styles.errorHelp}>
          <p>Still having trouble? </p>
          <button 
            className={styles.contactButton}
            onClick={handleContactSupport}
          >
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;